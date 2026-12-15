# Development

Standalone, without the platform:

```bash
cd Client
npm install
npm run dev     # development page with a URL field, or ?pdf=<url>
npm run lint
npm test        # the shared progress board
npm run build   # dist/assets/remoteEntry.js
```

In Docker, next to a running gaeco platform (network `gaeco-local`), from the repository root:

| Command | What it does |
| ------- | ------------ |
| `start.bat 1 [channel]` | starts the viewer from the image without a build |
| `start.bat 2` | builds the image from local source, starts the viewer |
| `start.bat 3` | builds the image from local source, starts nothing |
| `start.bat nobuild` | mode 1 with the tag in `_docker/.env` |

The channel picks the image of mode 1: `1` latest-dev, `2` latest-test, `3` latest, `4` the tag in
`_docker/.env`. Missing arguments are asked for. `start.bat` creates a missing `_docker/.env` from
`.env.example`; set `IMAGE_BASE_PATH` there to the registry you pull from. The container
`pdf-viewer-client` listens on `127.0.0.1:3140` (`_docker/docker-compose.override.yml`).

The NUKE build, as the pipelines run it: `./build.ps1 ClientCI` (`npm ci`, build, tests).
