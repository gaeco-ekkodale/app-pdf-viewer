# Interfaces

The viewer has no REST API, no SignalR hub and no Kafka topics. Its only interface is the props it gets
from the PluginHost.

## Props and the file

The viewer gets `ViewerProps` (`Client/src/plugin/props.ts`): the props of every plugin
(`selection`, `select`, `showSnackbar`, `FileViewer`) and `file` (`url`, `format`, `mimeType`,
`title`).

The app that owns a file fetches it with its own token and passes a `blob:` URL. The viewer loads
`file.url` as it is and sends no token to any URL.
