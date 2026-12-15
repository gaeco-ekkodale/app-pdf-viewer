// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import { useState } from 'react'
import PdfViewer from './PdfViewer'

/**
 * Development page (npm run dev), not exposed: the viewer in a bar of fixed width with the file
 * from the URL field or from ?pdf=<url>.
 */
export default function DevPage() {
  const [url, setUrl] = useState(() => new URLSearchParams(window.location.search).get('pdf') ?? '')
  return (
    <div className="flex h-screen flex-col gap-2 bg-gray-100 p-4">
      <input
        className="rounded border border-gray-300 bg-white px-3 py-1.5 text-sm"
        type="url"
        placeholder="PDF-URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <div className="flex min-h-0 w-[480px] flex-1 border border-gray-300">
        <PdfViewer file={url ? { url, format: 'pdf', title: url.split('/').pop() } : undefined} selection={null} />
      </div>
    </div>
  )
}
