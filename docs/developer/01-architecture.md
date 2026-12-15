# Architecture

The PDF Viewer is a client only: a Module Federation remote loaded by the PluginHost. It has no
server, no database and no Kafka access, and it reads and writes no graph data. The container
`pdf-viewer-client` is nginx serving the Vite build.

## Client

| Path | What |
| --- | --- |
| `src/PdfViewer.tsx` | The exposed module: toolbar, page, load error as a notice |
| `src/features/viewer/components/` | `PdfToolbar` (title, page navigation), `PdfContent` (react-pdf page) |
| `src/features/progress/` | Notices in the snackbar of the gaeco clients, stacked with the host's (same files as in the other clients) |
| `src/DevPage.tsx`, `src/main.tsx` | Development page for `npm run dev`: a viewer bar with a URL field, or `?pdf=<url>` |
| `src/index.css` | Tailwind; colours from the PluginHost (`--app-color-*`) |

Build details in `Client/vite.config.ts`:

- React and react-dom are shared as singletons with the host.
- The pdf.js worker is bundled with the remote and emitted as `.js`, so every nginx serves it with a
  JavaScript MIME type.
- Asset URLs in JS are relative to the importing module: loaded as a remote, the files live under the
  PluginHost's file proxy, not under the page origin.
- CSS is not split; the one stylesheet is attached to the exposed module.
