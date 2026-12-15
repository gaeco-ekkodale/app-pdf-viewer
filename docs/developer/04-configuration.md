# Configuration

The viewer has no runtime configuration and no environment variables of its own.

## Labels

The container `pdf-viewer-client` registers itself with its labels in `_docker/docker-compose.yml`:

| Label | Value |
| --- | --- |
| `app.client` | `app-pdf-viewer` |
| `app.mfe.entrypointPath` | `/assets/remoteEntry.js` |
| `app.mfe.exposedModule` | `PdfViewer` |
| `app.mfe.viewer.title` | `PDF` |
| `app.mfe.viewer.formats` | `pdf` |

The PluginHost shows the viewer for every file of the format `pdf`.
