# Dedicated job worker process — design

Follow-up of PR #4901 (job threads load only their own job modules, smaller DB pool, heap limit and heap log per job
thread).

## Problem

Every server instance (Heroku web dyno, Docker container, Kubernetes pod) runs the background jobs itself, each in a new
worker thread (`server/job/jobThreadExecutor.ts`), up to `JOB_QUEUE_CONCURRENCY` (default 3) at a time. After PR #4901
a job thread still costs **~46–64 MB of heap (~110–138 MB RSS) before doing any work**, plus the data the job loads:
heavy imports and exports can use far more. So:

- the web instances must be sized for the worst mix of jobs, not for serving requests;
- a job that exhausts the memory of its instance takes down the requests (and WebSocket connections) served by it;
- web capacity and job capacity can't be scaled separately.

## Goals

- Optionally run the jobs in **dedicated job worker processes**, separate from the processes serving HTTP and
  WebSocket requests: web instances then use no memory for jobs, worker instances are sized and scaled for jobs.
- Keep the current behavior (jobs in the web process) as the default, for single-server installations
  (`docs/install-ubuntu.md`), where a second process adds operations work without saving memory.
- No change for the webapp: same API, same job monitor, same WebSocket events.

## Non-goals

- Changing how a job works (inner jobs, transactions, progress): the `Job` classes run unchanged.
- Record updates from the data entry form (`recordsUpdateThread`): they need low latency and stay in the web process.
- The schedulers (`server/system/schedulers/`): they stay in the web process (they are light and cluster-locked).

## Current design (summary)

```mermaid
sequenceDiagram
  participant W as Webapp
  participant A as Web instance (API + JobQueue)
  participant T as Job thread
  participant DB as PostgreSQL
  W->>A: start import/export
  A->>DB: INSERT job (pending)
  A->>T: new Worker(jobThread.js, params)
  T->>DB: job transaction
  T-->>A: job updates (postMessage)
  A->>DB: UPDATE job (progress, status), throttled
  A-->>W: WebSocket jobUpdate (through ClusterBus)
  W->>A: download result (tempFileName)
  A->>A: read file from local temp folder
```

- `JobManager.enqueueJob(job)` (`server/job/jobManager.ts`) puts the job in the in-memory `JobQueue` of the instance that
  received the request, and inserts its `job` row (uuid, type, user, survey, status). The job **params live only in
  memory**: they reach the thread as `workerData`.
- `JobQueue` (`server/job/jobQueue.ts`) runs at most `JOB_QUEUE_CONCURRENCY` jobs per instance: one job per user, one
  per survey, one "global" job (no survey) at a time. Across instances it fails a job when the `job` table shows
  another active job of the same user or survey (`_hasActiveJobElsewhere`).
- Progress: the thread posts the serialized job to the main thread, which persists progress and status (throttled,
  500 ms) and notifies the user with `WebSocketServer.notifyUser` (arena-server), which already goes through the
  `ClusterBus` (Postgres `LISTEN/NOTIFY`), so it reaches the instance holding the user's socket.
- Cancel: `JobManager.cancelJobByUuid` / `cancelActiveJobByUserUuid` cancel locally and publish a `ClusterBus` event,
  handled by every instance.
- Crash recovery: running jobs touch their row every 5 minutes; `StaleJobsCleanup` fails rows not updated for 60
  minutes; at boot an instance fails the active rows tagged with its own instance id
  (`JobRepository.failOrphanedByInstanceId`).
- Files: the **job inputs and outputs are files in the local temp folder of the instance** running the job.
  Multi-instance deployments rely on sticky sessions so that the user's download request reaches that instance.

## Proposed design

```mermaid
flowchart LR
  W[Webapp] -- HTTP / WebSocket --> A[Web instances<br/>API, WebSocket, schedulers]
  A -- INSERT job row with params<br/>NOTIFY jobEnqueued --> DB[(PostgreSQL<br/>job table, ClusterBus)]
  DB -- claim pending job --> J[Job worker instances<br/>JobQueue + job threads]
  J -- progress, status, summary --> DB
  J -- jobUpdate via ClusterBus --> DB
  DB -- NOTIFY --> A
  A -- WebSocket jobUpdate --> W
  A <-- job input / output files --> S[(Shared file storage<br/>S3 or shared volume)]
  J <--> S
```

### Run modes

New env variable `JOB_RUNNER`:

| value                 | web process                                   | job worker process   |
| --------------------- | --------------------------------------------- | -------------------- |
| `inProcess` (default) | enqueues and runs the jobs (current behavior) | not used             |
| `external`            | enqueues the jobs (DB rows), never runs them  | claims and runs them |

`external` requires shared file storage (see [Files](#files)) and at least one job worker process: the web process logs
an error at boot if no worker has sent a heartbeat for a while (see [Worker liveness](#worker-liveness)).

### Swappable queue backend

The queue technology is kept behind two small interfaces, so that it can later be replaced (e.g. by BullMQ on Redis)
without touching the jobs, the API or the webapp:

- **`JobDispatcher`** (web side), the only thing `JobManager` calls: `enqueue(job)`, `cancelByUuid(jobUuid)`,
  `cancelByUserUuid(userUuid)`, `getJobSummary(jobUuid)`, `getActiveJobSummary(userUuid)`. Implementations:
  `InProcessJobDispatcher` (today's `JobQueue`), `DbJobDispatcher` (`external` mode); a `BullMqJobDispatcher` would add
  the job to a BullMQ queue instead of claiming it from the DB.
- **`JobSource`** (worker side): `start(onJob)`, `stop()`; it hands a claimed job (`uuid`, `type`, `params`,
  `userUuid`, `surveyId`) to the worker, which runs it with the shared execution code. Implementations: `DbJobSource`
  (claim query, `jobEnqueued` wake-up, poll); a BullMQ `Worker` would be another one.

What stays the same whatever the backend:

- the `job` table is the record of every job (status, progress, summary, result) read by the Jobs Monitor and by the
  summary endpoints: a backend only decides which job runs where and when;
- job params are plain JSON (already required by BullMQ job data), with the user referenced by `user_uuid`;
- job input and output files are in the shared storage, referenced by id;
- progress and cancel go through `ClusterBus`, not through the backend.

Moving to BullMQ would mean writing the two implementations and mapping the queue rules: global jobs and one job per
user / survey need BullMQ groups (BullMQ Pro) or a per-group concurrency of 1, which are not equivalent to the claim
query below and should be checked then.

### Job worker entry point

- New webpack entry `server/jobWorker.ts` → `dist/jobWorker.js`, next to `server.ts` and `jobThread.ts`.
- It initializes what jobs need and nothing else: temp folder, arena-server services
  (`initArenaServerServices`), file storage check, `ClusterBus.init()` (to publish job updates and receive cancel
  events). No Express app, no WebSocket server, no schedulers, no DB migrations (the web process runs them; the worker
  waits until the DB schema version is the expected one before claiming jobs).
- At boot it fails its own orphaned rows (`failOrphanedByInstanceId`, with its own instance id: on Heroku `DYNO` is
  stable across restarts, e.g. `worker.1`).
- On `SIGTERM` (deploys, dyno cycling) it stops claiming jobs and gives the running ones until the platform's grace
  period (30 s on Heroku) to end; the jobs still running are then failed at its next boot or by `StaleJobsCleanup`, as
  today.

### Queue in the database

The `job` table becomes the queue.

**Params persisted.** New column `job.params jsonb` (arena-server migration, `public` schema), written by
`JobRepository.insert`. Jobs are rebuilt in the worker from `type` and `params` with `JobCreator.createJob`, as the
job thread does today with `workerData`.

- The params must be JSON-serializable (today they only need to be structured-cloneable): audit the job params; known
  cases are dates (serialized as ISO strings) and local file paths (see [Files](#files)).
- `params.user` is not stored: the worker loads the user by `job.user_uuid` when it starts the job, so it uses the
  current auth groups.

**Claiming.** A worker with free capacity claims the next runnable job in one transaction:

```sql
SELECT pg_advisory_xact_lock(hashtext('job-claim'));

UPDATE job
SET status = 'running', instance_id = $instanceId, date_modified = now()
WHERE uuid = (
  SELECT j.uuid FROM job j
  WHERE j.status = 'pending'
    AND NOT EXISTS (SELECT 1 FROM job r WHERE r.status = 'running' AND r.user_uuid = j.user_uuid)
    AND (j.survey_id IS NULL
         OR NOT EXISTS (SELECT 1 FROM job r WHERE r.status = 'running' AND r.survey_id = j.survey_id))
    AND (j.survey_id IS NOT NULL
         OR NOT EXISTS (SELECT 1 FROM job r WHERE r.status = 'running' AND r.survey_id IS NULL))
  ORDER BY (j.survey_id IS NULL) DESC, j.date_created
  LIMIT 1
)
RETURNING *;
```

- The rules are the ones of `JobQueue._findNextJobIndex`, now cluster-wide: one running job per user, per survey, and
  one global job at a time; global jobs first, then by creation date.
- The transaction-scoped advisory lock serializes the claims (a claim takes a few ms), so two workers can't both see a
  survey as free. `FOR UPDATE SKIP LOCKED` alone is not enough: it locks the claimed row, not the rows the
  `NOT EXISTS` conditions read.
- A job blocked by a running one waits in the queue instead of being failed as today by `_hasActiveJobElsewhere` (a
  behavior change for the better: the user sees "pending" until the other job ends).
- Needed index: `job (status, date_created)` (partial on `status IN ('pending', 'running')`).

**Wake-up.** After inserting a job, the web process publishes a `jobEnqueued` `ClusterBus` event; workers with free
capacity try a claim when they receive it, when one of their jobs ends, and every 30 s (in case a notification is
lost, e.g. while the `LISTEN` connection is being re-established).

### Execution in the worker

The worker reuses `JobQueue` and `JobThreadExecutor` with a different source of jobs: instead of `enqueue()`d jobs it
runs the claimed ones, still each in its own job thread.

- Job threads keep the isolation per job (a crash or an out-of-memory error in a job thread fails only that job, see
  `JOB_THREAD_MAX_OLD_SPACE_SIZE`) and keep cancel and progress handling unchanged.
- Running jobs directly on the worker's main thread would save ~46 MB per job but lose that isolation, and a long
  synchronous step would delay heartbeats, cancel events and claims: not in the first version.
- `JOB_QUEUE_CONCURRENCY` sets the jobs per worker process; capacity is scaled by adding worker processes.

### Progress and status

- The worker persists progress and status as the web process does today (`_persistJobUpdate`, throttled 500 ms), and
  also the **last serialized job summary** (`jobToJSON`: inner jobs, current inner job, errors, result) in
  `job.props.summary`. `JobManager.getJobSummary` / `getActiveJobSummary` on the web process read it, so the job monitor
  shows inner jobs progress as today (`jobRowToSummary` alone can't rebuild it).
- The worker notifies the user with `WebSocketServer.notifyUser`, which publishes on the `ClusterBus`: the web instance
  holding the user's socket delivers it. Summaries over 7000 bytes (e.g. many errors) are already spilled to the DB by
  the `ClusterBus`.
- Heartbeat (`touchActiveJobs`, every 5 minutes) moves to the worker unchanged.

### Cancellation

- Running job: unchanged; the web process publishes the cancel `ClusterBus` event, the worker running the job cancels
  it (`handleClusterEvent` in `jobManager.ts`).
- Pending job: the web process sets the row to `canceled` with `UPDATE job SET status = 'canceled' WHERE uuid = $1 AND
status = 'pending'`; if no row is updated the job was just claimed, and the cancel event handles it.

### Worker liveness

Each worker upserts a row in a new `job_worker` table (instance id, concurrency, running jobs, last heartbeat) every
30 s and deletes it on shutdown. It's used to:

- show the workers in the Jobs Monitor (system admins);
- warn at web boot, and in the Jobs Monitor, when `JOB_RUNNER=external` and no worker is alive while jobs are pending
  (otherwise jobs would stay pending with no feedback).

### Files

The main prerequisite: a job may run on another machine than the one that received its input or will serve its output.

**Inputs.**

- Chunked uploads (`fileId` + `totalChunks`, merged by `PrepareImportFileJob` through `TempFileManager`): with S3
  storage the chunks are already in the bucket, so the worker can merge them. With file system storage the chunks are
  in the receiving instance's temp folder.
- Single-request uploads passed to a job as a local path (`file.tempFilePath`: e.g. `dataImportApi`, `taxonomyApi`):
  must move to chunked uploads, or be kept with `TempFileManager.keepFileForLaterUse` and passed as a `fileId` that the
  job resolves with `getKeptFilePath`.

**Outputs.** Export jobs write their result in the local temp folder and return its `tempFileName`; the download routes
read `FileUtils.tempFilePath(tempFileName)` (`surveyApi`, `categoryApi`, `geoApi`, `userApi`, `fileDownloadApi`, ...).
With `external`, the job stores its output with the configured temp storage (S3 object, as `keepFileForLaterUse` does),
and the download routes stream it from there. A shared helper (`TempFileManager.storeJobOutputFile` /
`openJobOutputFile`) keeps the routes and jobs simple; `TempFilesCleanup` deletes expired outputs in the bucket too.

**Storage options.**

- S3 (`FILE_STORAGE_AWS_*`): required for `external` on Heroku and Kubernetes. Already required to run more than one
  web instance.
- File system storage: supported only when web and worker processes share the temp folder (same host, or a shared
  volume, e.g. Docker Compose with a named volume mounted in both containers).

### Jobs enqueued by the server

`AllSurveysDataMigrationJob` is enqueued at boot by the web process: with `external` it's a row like the others, run by
a worker. The schedulers that only touch the DB keep running in the web process.

### Configuration

| env variable                    | default     | used by         | notes                                              |
| ------------------------------- | ----------- | --------------- | -------------------------------------------------- |
| `JOB_RUNNER`                    | `inProcess` | web, worker     | `external` to run the jobs in job worker processes |
| `JOB_QUEUE_CONCURRENCY`         | 3           | worker (or web) | jobs per process                                   |
| `JOB_THREAD_PG_POOL_MAX`        | 10          | worker (or web) | unchanged                                          |
| `JOB_THREAD_MAX_OLD_SPACE_SIZE` | none        | worker (or web) | unchanged                                          |

### Deployment

- **Heroku:** `Procfile` gets `worker: node ${NODE_MAX_OLD_SPACE_SIZE:+--max-old-space-size=$NODE_MAX_OLD_SPACE_SIZE} dist/jobWorker.js`;
  scale with `heroku ps:scale worker=1`. Web dynos can then use a smaller size. Release phase: none needed (the web
  process migrates the DB, the worker waits for it).
- **Docker (single server):** default `inProcess`, nothing changes. To use `external`, a second container from the same
  image with `CMD ["pm2-runtime", "jobWorker.js"]` (symlink like `server.js`), sharing the temp folder volume.
- **Kubernetes:** a second Deployment (`arena-job-worker`) in `infra/k8s/base`, same image and config, no Service or
  Ingress, its own resources and replicas; requires S3 storage (already required for more than one replica).

## Changes by repository

**arena-server**

- Migration: `job.params jsonb`, index on `job (status, date_created)`, table `job_worker`.
- `JobRepository`: `insert` with params, `claimNext({ instanceId })`, `cancelPending(uuid)`, `updateSummary`;
  `JobWorkerRepository` (upsert heartbeat, delete, list alive).
- `ClusterBus.init()` usable without the WebSocket server (check that `WebSocketServer.notifyUser` works in a process
  that didn't call `WebSocketServer.init`).

**arena**

- `server/jobWorker.ts` (entry point) and its webpack entry.
- `JobDispatcher` / `JobSource` interfaces (see [Swappable queue backend](#swappable-queue-backend)); `JobManager`
  delegates to the dispatcher of the configured run mode. In `external` mode the dispatcher inserts the row with params
  and publishes `jobEnqueued`, reads summaries from the DB and cancels pending jobs with `cancelPending`.
- `JobQueue`: execution code shared by the in-process dispatcher and the worker's job source.
- Job params audit (JSON-serializable), user loaded from `user_uuid`.
- Files: job inputs as `fileId`s, job outputs in the temp storage, download routes reading from it.
- Jobs Monitor: workers list, "no worker alive" warning.
- Deployment: `Procfile`, Dockerfile symlink, Kubernetes Deployment, `docs/architecture.md`,
  `docs/server-requirements.md`, `infra/k8s/README.md`.

## Rollout

1. Files: job inputs as `fileId`s and job outputs in the temp storage, in both modes (no behavior change for users;
   also removes the need for sticky sessions to download job results with several web instances).
2. arena-server: migration and repository functions; params persisted for every job (unused by `inProcess`).
3. arena: job worker entry point and `external` mode, tested on a staging app with `JOB_RUNNER=external`.
4. Production: one worker dyno, then smaller web dynos once the heap logs of real jobs confirm the sizes.

Each step can be released and reverted on its own. Switching `JOB_RUNNER` back to `inProcess` restores the current
behavior; jobs still pending in the DB at that moment are not run by the web processes (their queue is in memory):
let the workers drain the queue first, otherwise `StaleJobsCleanup` fails them after 60 minutes.

## Risks and open questions

- **Params serialization:** a job param that is not JSON-serializable (class instance, `Buffer`, `Map`) breaks the job
  only in `external` mode. Mitigation: always persist the params (step 2) and rebuild the job from the stored JSON in
  `inProcess` mode too, so that the two modes behave the same.
- **Latency:** a job starts after the `jobEnqueued` notification round trip (a few ms, or up to 30 s if the
  notification is lost); small jobs started from a dialog may feel slower.
- **More DB writes:** the summary is written with every throttled progress update. If it becomes a problem, write it
  only when the inner job changes and at the end.
- **Jobs needing the web process memory:** none found (job threads already run in separate isolates and communicate
  only through messages, the DB and the `ClusterBus`), but every job type must be run once in `external` mode on
  staging before production.
- **Open:** keep a job thread per job in the worker, or one job per worker process (simpler, no thread overhead, scaled
  by worker count)? This design keeps threads to reuse the existing code; to revisit with the heap logs.

## Alternatives considered

- **Job queue library on PostgreSQL** (pg-boss, Graphile Worker): mature claiming, retries and scheduling, but the
  per-user / per-survey / global rules, the progress and summary, the cancel and the Jobs Monitor would still be ours,
  and we would have two job tables to keep in sync. The claim query above covers what we need.
- **Redis queue** (BullMQ): adds a service to operate, for a load (a few jobs per minute) that PostgreSQL handles. Kept
  possible for later through the [swappable queue backend](#swappable-queue-backend).
- **Keep jobs in the web process, run them on its main thread** (no worker threads): saves the thread overhead but a
  CPU-heavy step blocks requests and a job crash takes down the instance: the opposite of the goal.
