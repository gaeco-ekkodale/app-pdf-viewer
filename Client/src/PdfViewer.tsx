// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import { useCallback, useState } from 'react'
import { pdfjs } from 'react-pdf'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import PdfToolbar from './features/viewer/components/PdfToolbar'
import PdfContent from './features/viewer/components/PdfContent'
import ProgressSnackbar from './features/progress/ProgressSnackbar'
import { GERMAN_PROGRESS_TEXTS, notify } from './features/progress/progressBoard'
import type { ViewerProps } from './plugin/props'
import './index.css'

// pdf.js worker bundled with this remote (same pdfjs-dist version as react-pdf). The URL is
// resolved relative to this module (vite.config.ts renderBuiltUrl), i.e. under the PluginHost's
// file proxy when loaded as a remote; pdf.js wraps cross-origin worker URLs itself.
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

/** The one notice of a file that failed to load. */
const LOAD_ERROR_NOTICE = 'pdf-viewer.load-error'

/**
 * Format viewer for PDF files (exposed as ./PdfViewer, label app.mfe.viewer.formats "pdf").
 *
 * Shows `file.url`: usually a blob: URL of the app that owns the file and fetched it with its own
 * token. The viewer sends no token; any other URL is loaded as it is.
 */
export default function PdfViewer(props: Partial<ViewerProps>) {
  const file = props.file ?? null
  const url = file?.url ?? ''
  const [pageNumber, setPageNumber] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [shownUrl, setShownUrl] = useState(url)

  // A new file starts on page 1 (reset during render, not in an effect).
  if (url !== shownUrl) {
    setShownUrl(url)
    setPageNumber(1)
    setPageCount(0)
  }

  const handleLoadSuccess = useCallback((numPages: number) => {
    setPageCount(numPages)
    setPageNumber((current) => Math.min(current, numPages))
  }, [])

  const handleLoadError = useCallback((error: Error) => {
    console.error('[PdfViewer] Load error:', error)
    notify({ id: LOAD_ERROR_NOTICE, severity: 'error', title: 'PDF konnte nicht geladen werden.' })
  }, [])

  return (
    <div className="flex h-full w-full flex-1 flex-col overflow-hidden bg-light">
      {url && (
        <PdfToolbar
          title={file?.title}
          url={url}
          pageNumber={pageNumber}
          pageCount={pageCount}
          onPageChange={setPageNumber}
        />
      )}
      <PdfContent url={url} pageNumber={pageNumber} onLoadSuccess={handleLoadSuccess} onLoadError={handleLoadError} />
      <ProgressSnackbar texts={GERMAN_PROGRESS_TEXTS} locale="de-DE" />
    </div>
  )
}
