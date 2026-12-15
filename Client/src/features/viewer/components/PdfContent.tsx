// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import { useEffect, useRef, useState } from 'react'
import { Document, Page } from 'react-pdf'

interface PdfContentProps {
  /** The file to show; empty shows the empty state. */
  url: string
  /** The page to show (1-based). */
  pageNumber: number
  onLoadSuccess: (numPages: number) => void
  onLoadError: (error: Error) => void
}

const spinner = <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-primary" />

/** The page at the width of the viewer, or the empty, loading and error states. */
export default function PdfContent({ url, pageNumber, onLoadSuccess, onLoadError }: PdfContentProps) {
  const area = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  // The viewer bar can be narrow and is resizable: the page follows its width.
  useEffect(() => {
    const element = area.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={area} className="flex min-h-0 flex-1 justify-center overflow-auto p-3">
      {!url ? (
        <p className="self-center text-sm text-gray-500">Keine Datei ausgewählt.</p>
      ) : (
        <Document
          key={url}
          file={url}
          onLoadSuccess={({ numPages }) => onLoadSuccess(numPages)}
          onLoadError={onLoadError}
          loading={<div className="flex justify-center p-12">{spinner}</div>}
          error={<p className="p-8 text-center text-sm text-red-600">PDF konnte nicht geladen werden.</p>}
        >
          <div className="border border-gray-200 bg-white shadow-sm">
            <Page
              pageNumber={pageNumber}
              width={width > 0 ? width : undefined}
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </div>
        </Document>
      )}
    </div>
  )
}
