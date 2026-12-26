-- Restores node.node_def_uuid (phase A shape) in every survey schema, to start a release of phase A (3.1.3) again
-- after a release dropping it. Run it with the server stopped; the RDB views are recreated by the app.
DO $$
DECLARE
  s text;
BEGIN
  FOR s IN
    SELECT table_schema FROM information_schema.columns
    WHERE table_name = 'node' AND column_name = 'node_def_id' AND table_schema ~ '^survey_\d+$'
      AND NOT EXISTS (
        SELECT 1 FROM information_schema.columns c
        WHERE c.table_schema = columns.table_schema AND c.table_name = 'node' AND c.column_name = 'node_def_uuid'
      )
  LOOP
    EXECUTE format('ALTER TABLE %I.node ADD COLUMN node_def_uuid uuid', s);
    EXECUTE format('UPDATE %I.node n SET node_def_uuid = nd.uuid FROM %I.node_def nd WHERE nd.id = n.node_def_id', s, s);
    EXECUTE format('ALTER TABLE %I.node ALTER COLUMN node_def_uuid SET NOT NULL', s);
    EXECUTE format(
      'ALTER TABLE %I.node ADD CONSTRAINT node_node_def_fk FOREIGN KEY (node_def_uuid) REFERENCES %I.node_def (uuid) ON DELETE CASCADE',
      s, s
    );
    EXECUTE format('CREATE INDEX node_node_def_uuid_idx ON %I.node (node_def_uuid)', s);
    -- phase A fills node_def_id when a node is inserted with node_def_uuid only
    EXECUTE format(
      'CREATE OR REPLACE FUNCTION %I.node_set_node_def_id() RETURNS trigger LANGUAGE plpgsql AS $body$ '
        || 'BEGIN SELECT nd.id INTO NEW.node_def_id FROM %I.node_def nd WHERE nd.uuid = NEW.node_def_uuid; '
        || 'RETURN NEW; END $body$',
      s, s
    );
    EXECUTE format(
      'CREATE TRIGGER node_set_node_def_id_trigger BEFORE INSERT ON %I.node FOR EACH ROW '
        || 'WHEN (NEW.node_def_id IS NULL) EXECUTE FUNCTION %I.node_set_node_def_id()',
      s, s
    );
  END LOOP;
END
$$;

-- the arena-server migration is recorded as applied: forget it, so it runs again on the next upgrade
DO $$
DECLARE
  s text;
BEGIN
  FOR s IN SELECT nspname FROM pg_namespace WHERE nspname ~ '^survey_\d+$' LOOP
    IF to_regclass(s || '.migrations') IS NOT NULL THEN
      EXECUTE format('DELETE FROM %I.migrations WHERE name = %L', s, '/20261220100000-rebuild-table-node-drop-node-def-uuid');
    END IF;
  END LOOP;
END
$$;

-- surveys stamped with the phase B release (data migration step 3.1.5) are migrated again by the next upgrade
UPDATE survey SET app_version = '3.1.4' WHERE string_to_array(app_version, '.')::int[] >= '{3,1,5}';
