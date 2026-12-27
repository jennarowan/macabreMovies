## What It Is
This is a web app that (MVP) lets you track horror movies you've watched and rate them.

## Status
Planning: requirements in progress

## Quick Start
cp .env.example .env
docker compose config --quiet   # no output means the file is valid
docker compose up -d db
docker compose ps               # STATUS shows (healthy) within about 30 s
docker compose down             # stops it; the volume and data stay

## Tech Stack
Will link to ADR

## Contributing
[This](CONTRIBUTING.md) is how development of this application is run.
