// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

interface PdfToolbarProps {
  /** Title of the file, if the owning app gave one. */
  title?: string
  /** The file URL, opened in a new tab from the title. */
  url: string
  /** The page shown (1-based). */
  pageNumber: number
  /** The pages of the file (0 while unknown). */
  pageCount: number
  onPageChange: (page: number) => void
}

const navButton =
  'rounded px-2 py-0.5 text-sm text-primary transition-colors hover:bg-primary/10 disabled:cursor-default disabled:text-gray-300 disabled:hover:bg-transparent'

/** File title and page navigation. */
export default function PdfToolbar({ title, url, pageNumber, pageCount, onPageChange }: PdfToolbarProps) {
  return (
    <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-3 py-1.5">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-0 flex-1 truncate text-sm text-gray-700 hover:text-primary hover:underline"
        title="In neuem Tab öffnen"
      >
        {title || 'PDF'}
      </a>
      {pageCount > 0 && (
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            className={navButton}
            onClick={() => onPageChange(Math.max(1, pageNumber - 1))}
            disabled={pageNumber <= 1}
            title="Vorherige Seite"
            aria-label="Vorherige Seite"
          >
            ‹
          </button>
          <span className="min-w-[4.5rem] text-center text-sm tabular-nums text-gray-700">
            {pageNumber} / {pageCount}
          </span>
          <button
            type="button"
            className={navButton}
            onClick={() => onPageChange(Math.min(pageCount, pageNumber + 1))}
            disabled={pageNumber >= pageCount}
            title="Nächste Seite"
            aria-label="Nächste Seite"
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}
