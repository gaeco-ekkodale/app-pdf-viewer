# PDF Viewer

Format viewer for PDF files. The PluginHost shows it in its viewer bar for files of the format
`pdf`, e.g. when an app opens a document through its `FileViewer` prop. It has no menu entry and
no backend.

- Container `pdf-viewer-client`, identity `app.client: app-pdf-viewer`, module `PdfViewer`
  (`app.mfe.viewer.formats: "pdf"`).
- The app that owns a file fetches it with its own token and passes a `blob:` URL; the viewer sends
  no token.
