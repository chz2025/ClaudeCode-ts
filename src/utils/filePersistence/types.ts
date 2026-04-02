export type TurnStartTime = number

export type PersistedFile = {
  filename: string
  file_id: string
}

export type FailedPersistence = {
  filename: string
  error: string
}

export type FilesPersistedEventData = {
  files: PersistedFile[]
  failed: FailedPersistence[]
}

// Keep concurrency conservative for BYOC uploads until the original tuning
// values are recovered from the published build.
export const DEFAULT_UPLOAD_CONCURRENCY = 4

// Cap the number of files processed per turn to avoid runaway uploads.
export const FILE_COUNT_LIMIT = 1000

// Session outputs are written under {cwd}/{sessionId}/outputs.
export const OUTPUTS_SUBDIR = 'outputs'
