# Quick reference

- **Maintained by**:  
  [Open Foris Initiative](https://openforis.org)

- **Documentation**:  
  [Open Foris Arena Website](https://openforis.org/tools/arena/)

- **Online platform**:  
  [Open Foris Arena](https://www.openforis-arena.org)

- **Where to get help**:  
  [Open Foris Support Forum](https://openforis.support)

# What is Arena?

Arena is a cloud-based platform for storing and processing data collected in field inventories or questionnaires. It provides a fast and flexible way to set up a survey and start entering data for a team. It offers tools for data quality assurance with the help of data validation and reporting methods. Arena also offers multilingual data entry forms, multi-cycle data management, and computing of new result attributes and running statistical analysis with integrated connection to RStudio Server or local installation of RStudio.

Arena also offers a map with access to satellite images. The Arena Map can be used, for example, for verifying locations of collected data, and for conducting sample-based image interpretation.

![logo](https://www.openforis.org/wp-content/uploads/2025/07/OpenForis-arena-Logo.svg)

# Installation

## Prerequisites

- [download and install Docker](https://www.docker.com/). Docker is an open platform for developing, shipping, and running applications.

- Install a local database (PostgreSQL) as a Docker container. Run this command from command line; it will create also a database named 'arena' and a user 'arena' with password 'arena' and will make the DBMS listen on port 5444 (you can change those parameters as you wish):

```console
$ docker run -d --name arena-db -p 5444:5432 --shm-size=1g -v arena-data:/var/lib/postgresql/data -e POSTGRES_DB=arena -e POSTGRES_PASSWORD=arena -e POSTGRES_USER=arena postgis/postgis:17-3.7
```

- `--shm-size=1g`: Docker gives containers only 64 MB of shared memory (`/dev/shm`) by default. PostgreSQL uses it for parallel queries, and when it runs out queries fail with `could not resize shared memory segment ... No space left on device`.
- `-v arena-data:/var/lib/postgresql/data`: keeps the data in a named volume (`arena-data`), so the container can be recreated with the same command without losing it.

You can also use an already existing PostgreSQL database installed in a different way and configure Arena to connect to it.

## Prepare a file with the parameters to pass to Arena

The file (call it **arena.env**) must be a text file with this content:

```properties
# Default web server port
ARENA_PORT=9090

# DB
## specify the connection parameters as a URL in the format
## postgres://user:password@host:port/database
# DATABASE_URL=postgres://arena:arena@localhost:5444/arena
## or parameter by parameter
PGHOST=localhost
PGPORT=5444
PGDATABASE=arena
PGUSER=arena
PGPASSWORD=arena
# PGSSL=false
# PGSSL_ALLOW_UNAUTHORIZED=false

# temporary uploaded files folder
TEMP_FOLDER=/home/your_user/openforis/arena/upload

# FILES STORAGE
## (if both FILE_STORAGE_PATH and FILE_STORAGE_AWS_S3_BUCKET_NAME are not specified, files will be stored in DB)

## FILES STORAGE (file system)
### path of a folder in the file system used to store files
FILE_STORAGE_PATH=

## FILES STORAGE (AWS S3 Bucket)
# FILE_STORAGE_AWS_S3_BUCKET_NAME=
# FILE_STORAGE_AWS_S3_BUCKET_REGION=
# FILE_STORAGE_AWS_ACCESS_KEY=
# FILE_STORAGE_AWS_SECRET_ACCESS_KEY=

# Email
# email service; allowed values: sendgrid / office365 / amazonSES
# if not set, sendgrid is used when SENDGRID_API_KEY is set, otherwise emails are not sent
# - sendgrid service, only SENDGRID_API_KEY is required
# - office365 service: EMAIL_AUTH_USER and EMAIL_AUTH_PASSWORD are required
# - amazonSES service: EMAIL_AMAZON_SES_HOST and optionally EMAIL_AMAZON_SES_PORT are required
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY= # get it from https://sendgrid.com/
# EMAIL_FROM= # optional: custom sender email address; if not specified, ADMIN_EMAIL is used
# EMAIL_AUTH_USER=
# EMAIL_AUTH_PASSWORD=
# EMAIL_AMAZON_SES_HOST=
# 465 or 2465 for TLS; 25, 587 or 2587 for STARTTLS
# EMAIL_AMAZON_SES_PORT=465
# Optional: custom email transport options could be specified.
# EMAIL_TRANSPORT_OPTIONS=
# e.g. (for MS office365 service) EMAIL_TRANSPORT_OPTIONS={"host":"smtp.office365.com","port":"587","auth":{"user":"testuser@mydomain.org","pass":"yoursecretpassword"},"secure":false,"requireTLS":true}

# Analysis
ANALYSIS_OUTPUT_DIR=/home/your_user/openforis/arena/analysis

# Server
## Set to true if http requests must be forwarded to https
USE_HTTPS=false

## Maximum file upload size in bytes (default: 1GB)
# FILE_UPLOAD_LIMIT=

## Allow users to request access to surveys (default: true)
# ALLOW_USER_ACCESS_REQUEST=true

## Let users create their account directly, without the approval of a system admin (default: false)
# ALLOW_USER_SELF_REGISTRATION=false

## Number of concurrent background jobs (default: 3)
# JOB_QUEUE_CONCURRENCY=3

## DB connections pool size of each background job thread (default: 10)
# JOB_THREAD_PG_POOL_MAX=10

## Max heap size (MB) of each background job thread; a job exceeding it fails (default: no limit other than the Node.js one)
# JOB_THREAD_MAX_OLD_SPACE_SIZE=

## Set to true to disable activity logging
# ACTIVITY_LOG_DISABLED=false
## Categories of activities to log, comma separated (all if not set): survey, category, taxonomy, record,
## recordData (node creations, value updates and deletions: by far the largest part of the activity log), user, analysis
# ACTIVITY_LOG_CATEGORIES=survey,category,taxonomy,record,user,analysis

## Set to true to enable experimental features
# EXPERIMENTAL_FEATURES=false

# Google Analytics (not mandatory): Google tag ID (e.g. G-XXXXXXXXXX); disabled if not set
# GOOGLE_ANALYTICS_ID=

# RStudio Server (not mandatory)
# RSTUDIO_DOWNLOAD_SERVER_URL=
# RSTUDIO_SERVER_URL=
# RSTUDIO_POOL_SERVER_URL=
# RSTUDIO_POOL_SERVICE_KEY=

# Arena Mobile web preview in the survey designer (experimental, needs EXPERIMENTAL_FEATURES=true): downloaded by the build (yarn mobile-preview:download,
# version in package.json arenaMobileWebPreview) and served under /mobile-preview/; overrides (not mandatory):
# MOBILE_PREVIEW_URL=
# ARENA_MOBILE_WEB_PREVIEW_VERSION=

# WHISP (geo data integration, not mandatory)
# WHISP_API_KEY=

# reCAPTCHA
RECAPTCHA_ENABLED=false
# reCAPTCHA v2 keys; to be specified if reCAPTCHA is enabled (get it from https://www.google.com/recaptcha/about/)
# RECAPTCHA_SITE_KEY=
# RECAPTCHA_SECRET_KEY=

# MAP
## Planet Lab Maps API key (get it from https://www.planet.com/markets/mapping/)
# MAP_API_KEY_PLANET=

# System Admin user email address
# used to create default system admin user when DB is empty
# and to send emails to the users
ADMIN_EMAIL=
# Admin user password: used only when default system admin user is created the first time
# it MUST BE DELETED after the first startup
ADMIN_PASSWORD=
```

## Install and run Arena

Running the following command from command line will install Arena as a Docker container:

```console
$ docker run --env-file ./arena.env --network="host" openforis/arena:latest
```

You can run this command in the same folder where you have defined the arena.env file or specify its path in the command, in the '--env-file' parameter.
Arena will start on the port specified in the arena.env file (9090 by default).
You can use the same command to start up Arena again once you stop it.

## Open Arena in the browser

Once you started Arena with the previous command, you can open this address in your browser:
http://localhost:9090

If the installation process was successful, the Arena login form should appear.

When Arena starts up the first time, a system admnistrator user is created using the parameters ADMIN_EMAIL and ADMIN_PASSWORD specified in the arena.env file, so you can use that email address and password to access Arena the first time. The password can be changed using the **Change password** function in Arena.

## Run R Studio Server locally

To install RStudio Server as a Docker container run the following command (replace ANALYSIS_OUTPUT_DIR with the value of the ANALYSIS_OUTPUT_DIR environment variable):

```console
$ docker run -d --name arena-rstudio --network=host -v ANALYSIS_OUTPUT_DIR:/home/rstudio -e DISABLE_AUTH=true rocker/rstudio
```

To restart RStudio server run

```console
$ docker container restart arena-rstudio
```

Visit http://localhost:8787 in your browser to access the rStudio server instance.

## Install on an Ubuntu server

Step-by-step guide (Docker, PostgreSQL/PostGIS, nginx with HTTPS, updates and backups): [docs/install-ubuntu.md](./docs/install-ubuntu.md).

## Deploy on Kubernetes

Kustomize manifests and instructions are in [infra/k8s](./infra/k8s/README.md).

# License

Arena is [MIT licensed](./LICENSE).

# Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md).
