<div align="center">
  <img src="https://raw.githubusercontent.com/gaeco-ekkodale/.github/main/assets/gaeco_logo_horizontal_color.png" width="200" alt="gaeco logo">

  # app-pdf-viewer

  <em>Format viewer for PDF files in the viewer bar of the PluginHost.</em>

  [![License](https://img.shields.io/badge/license-fair--code-blue.svg)](LICENSE.md)
  [![Version](https://img.shields.io/github/v/release/gaeco-ekkodale/app-pdf-viewer)](../../releases)

  [gaeco-ekkodale Organization](https://github.com/gaeco-ekkodale) · [All Repos](https://github.com/orgs/gaeco-ekkodale/repositories)
</div>

---

gaeco (Graphs for Architecture, Engineering, Construction, Operations) is an event-driven microservice platform for BIM data management. It translates external building-industry standards (IFC, IBPDI, Brick Schema, ASHRAE 223 and others) into a shared, versioned classification and relationship model (Guideline + Ontology) and exposes consistent, graph-based building data (Instance) across use cases and departments — without forcing every consumer onto one rigid schema. Built for organizations managing building/portfolio data across disconnected departmental systems (construction, facilities management, leasing, accounting) that need automatic, reliable data propagation instead of manual, error-prone hand-offs.

> This project is licensed under the [Source Available](LICENSE.md). Source code is viewable and usable; commercial use is restricted.

# PDF Viewer

Format viewer for PDF files in gaeco. The PluginHost shows it as a tab of its viewer bar for every
file of the format `pdf`, e.g. when an app opens a document through its `FileViewer` prop. It has
no menu entry, no backend and no runtime configuration.

It runs as part of the gaeco platform: install it with the AppOrchestrator, or start the whole
platform as described in the [quick start](https://github.com/gaeco-ekkodale/gaeco).

| Part | What |
| --- | --- |
| `Client/` | React 19 + Vite, Module Federation remote exposing `./PdfViewer`, pdf.js via react-pdf. |
| `_docker/` | The package for the AppOrchestrator: `manifest.yaml`, `docker-compose.yml`, `.env.schema*.yaml`, icon, the package [README](_docker/README.md). |
| `build/`, `_pipeline/` | NUKE build on the shared package `Gaeco.Pipelines.Build`, Azure Pipelines on the shared templates of tools-pipelines. |

## Develop locally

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

## Documentation

- [docs/user/](docs/user/README.md): what a user sees and does
- [docs/developer/](docs/developer/README.md): architecture, props and how the file gets to the viewer,
  labels, development
- Using gaeco: [user guide](https://github.com/gaeco-ekkodale/gaeco/tree/main/docs/user)
- Writing an app: [modules guide](https://github.com/gaeco-ekkodale/gaeco/tree/main/docs/developer/modules)

