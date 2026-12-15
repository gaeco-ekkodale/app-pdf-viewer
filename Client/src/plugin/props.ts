// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import type { ComponentType } from 'react'

// The props the PluginHost passes to every plugin. Module Federation shares no types between
// builds, so they are repeated here.

export type Severity = 'success' | 'info' | 'warning' | 'error'

export type SnackbarContextType = (message: string, severity?: Severity, options?: Record<string, unknown>) => void

export type Selection = { nodeId: string; classification?: string; useCaseId?: string }

export type FileRef = { url: string; format?: string; mimeType?: string; title?: string }

export type PluginProps = {
  showSnackbar?: SnackbarContextType
  /** What is selected, shared by the app and its viewers. */
  selection: Selection | null
  /** Changes the selection; showViewers opens the viewer bar. */
  select: (selection: Selection | null, options?: { showViewers?: boolean }) => void
  /** Shows a file in the matching format viewer (PDF, IFC …). */
  FileViewer: ComponentType<{ file: FileRef }>
}

/** A format viewer also gets the file. */
export type ViewerProps = PluginProps & { file?: FileRef }
