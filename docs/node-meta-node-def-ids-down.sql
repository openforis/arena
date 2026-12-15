-- Down script of the 3.1.3 survey data migration "node meta dictionaries indexed by node def id".
-- Run it on the Arena database BEFORE starting an Arena version older than 3.1.3 (not needed otherwise).
-- It moves the node meta dictionaries stored under the short keys, indexed by child def id (cA, cE, cV, cR, cMin, cMax),
-- back under their legacy keys, indexed by child def uuid (childApplicability, cEdit, cVis, cReq, childrenMinCount,
-- childrenMaxCount), and the flags stored under short keys (dV, qV) back under their legacy keys (defaultValueApplied,
-- qualifierValueApplied), then stamps the converted surveys with version 3.1.2, so that upgrading again converts them again.
-- A legacy item already in a row is kept (it was written by an older server, so it is the most recent one).
DO $$
DECLARE
  survey_schema text;
  stored_keys text[] := ARRAY['cA', 'cE', 'cV', 'cR', 'cMin', 'cMax'];
  legacy_keys text[] := ARRAY['childApplicability', 'cEdit', 'cVis', 'cReq', 'childrenMinCount', 'childrenMaxCount'];
  stored_flag_keys text[] := ARRAY['dV', 'qV'];
  legacy_flag_keys text[] := ARRAY['defaultValueApplied', 'qualifierValueApplied'];
  legacy_dictionaries text;
  legacy_flags text;
BEGIN
  FOR survey_schema IN
    SELECT ns.nspname
    FROM pg_namespace ns
    JOIN pg_class c ON c.relnamespace = ns.oid AND c.relname = 'node' AND c.relkind = 'r'
    WHERE ns.nspname ~ '^survey_\d+$'
  LOOP
    SELECT string_agg(
      format(
        '%L, CASE WHEN n.meta ? %L THEN NULL ELSE ('
          || 'SELECT jsonb_object_agg(nd.uuid::text, e.value) FROM jsonb_each(n.meta -> %L) e '
          || 'JOIN %I.node_def nd ON nd.id = (CASE WHEN e.key ~ ''^\d+$'' THEN e.key::bigint END)'
          || ') END',
        legacy_keys[i], legacy_keys[i], stored_keys[i], survey_schema
      ),
      ', '
    )
    INTO legacy_dictionaries
    FROM generate_subscripts(stored_keys, 1) i;

    SELECT string_agg(
      format('%L, CASE WHEN n.meta ? %L THEN NULL ELSE n.meta -> %L END', legacy_flag_keys[i], legacy_flag_keys[i], stored_flag_keys[i]),
      ', '
    )
    INTO legacy_flags
    FROM generate_subscripts(stored_flag_keys, 1) i;

    EXECUTE format(
      'UPDATE %I.node n SET meta = (n.meta - $1) || jsonb_strip_nulls(jsonb_build_object(%s, %s)) WHERE n.meta ?| $1',
      survey_schema, legacy_dictionaries, legacy_flags
    ) USING stored_keys || stored_flag_keys;

    UPDATE public.survey s
    SET app_version = '3.1.2'
    WHERE s.id = substring(survey_schema FROM '^survey_(\d+)$')::int
      AND (regexp_match(s.app_version, '^(\d+)\.(\d+)\.(\d+)'))::int[] >= ARRAY[3, 1, 3];
  END LOOP;
END $$;
