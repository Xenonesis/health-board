'use client'

import * as React from 'react'
import {
  FileText,
  FileImage,
  UploadCloud,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { UploadedReportItem } from '@/lib/types'
import { ALLOWED_EXTENSIONS, ALLOWED_FILE_TYPES, MAX_FILE_SIZE_BYTES } from '@/lib/inquiry-schema'
import { cn } from '@/lib/utils'

interface FileDropzoneProps {
  reports: UploadedReportItem[]
  onChange: (reports: UploadedReportItem[]) => void
  disabled?: boolean
}

interface UploadProgressItem {
  id: string
  name: string
  size: number
  progress: number
  status: 'uploading' | 'success' | 'error'
  error?: string
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))}\u00A0${sizes[i]}`
}

export function FileDropzone({ reports, onChange, disabled = false }: FileDropzoneProps) {
  const [isDragOver, setIsDragOver] = React.useState(false)
  const [uploadingQueue, setUploadingQueue] = React.useState<UploadProgressItem[]>([])
  const [generalError, setGeneralError] = React.useState<string | null>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files)
    setGeneralError(null)

    if (reports.length + fileArray.length > 10) {
      setGeneralError('You can upload a maximum of 10 medical reports.')
      return
    }

    for (const file of fileArray) {
      // Size check
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setGeneralError(`File "${file.name}" exceeds the 10 MB maximum limit.`)
        continue
      }

      // Type check
      const fileExt = `.${file.name.split('.').pop()?.toLowerCase()}`
      if (!ALLOWED_FILE_TYPES.includes(file.type) && !ALLOWED_EXTENSIONS.includes(fileExt)) {
        setGeneralError(`File "${file.name}" is not a supported format. Please upload PDF, JPG, or PNG files.`)
        continue
      }

      const tempId = `up_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const queueItem: UploadProgressItem = {
        id: tempId,
        name: file.name,
        size: file.size,
        progress: 10,
        status: 'uploading',
      }

      setUploadingQueue((prev) => [...prev, queueItem])

      try {
        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/inquiries/upload', {
          method: 'POST',
          body: formData,
        })

        if (!res.ok) {
          const errData = await res.json()
          throw new Error(errData.error || 'Failed to upload report file.')
        }

        const data = await res.json()

        const newReportItem: UploadedReportItem = {
          id: data.id || data.fileId || tempId,
          fileName: data.fileName || file.name,
          fileSize: data.fileSize || file.size,
          fileType: data.fileType || file.type,
          storagePath: data.storagePath || data.fileUrl || '',
          uploadedAt: new Date().toISOString(),
        }

        onChange([...reports, newReportItem])
        setUploadingQueue((prev) => prev.filter((item) => item.id !== tempId))
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Upload failed'
        setUploadingQueue((prev) =>
          prev.map((item) =>
            item.id === tempId
              ? { ...item, status: 'error', error: message }
              : item
          )
        )
      }
    }
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled) setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
    if (!disabled && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleRemove = (id: string) => {
    onChange(reports.filter((r) => r.id !== id))
  }

  const handleDismissFailedUpload = (id: string) => {
    setUploadingQueue((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-4">
      {/* Drop Zone Box */}
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={cn(
          'relative flex flex-col items-center justify-center p-8 sm:p-10 rounded-3xl border-2 border-dashed transition-colors cursor-pointer text-center',
          isDragOver
            ? 'border-primary bg-accent ring-2 ring-primary/20'
            : 'border-border bg-card hover:bg-secondary/50 hover:border-primary/40',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          disabled={disabled}
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFiles(e.target.files)
              e.target.value = ''
            }
          }}
          className="sr-only"
          aria-label="Upload Medical Reports"
        />

        <div className="h-14 w-14 rounded-2xl bg-accent text-primary flex items-center justify-center mb-3.5 shadow-subtle">
          <UploadCloud className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="text-sm font-bold text-foreground mb-1 font-display">
          Drag and drop medical reports here
        </p>
        <p className="text-xs text-muted-foreground mb-3">
          or{' '}
          <span className="text-primary font-semibold underline underline-offset-2">
            browse from your device
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted-foreground">
          <span className="px-2.5 py-0.5 rounded-full bg-secondary font-mono border border-border">
            PDF, JPG, PNG
          </span>
          <span>•</span>
          <span className="font-mono">Max 10 MB per file</span>
          <span>•</span>
          <span>Up to 10 files</span>
        </div>
      </div>

      {/* Error notification */}
      {generalError && (
        <div
          role="alert"
          aria-live="polite"
          className="p-3.5 rounded-2xl border border-destructive/20 bg-destructive/10 text-xs text-destructive flex items-start gap-2.5 shadow-subtle"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 font-medium">{generalError}</div>
          <button
            type="button"
            onClick={() => setGeneralError(null)}
            className="text-destructive hover:opacity-80"
            aria-label="Dismiss error"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Uploading In-Progress Queue */}
      {uploadingQueue.length > 0 && (
        <div className="space-y-2">
          {uploadingQueue.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 text-xs shadow-subtle"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <Loader2 className="h-4 w-4 text-primary animate-spin shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-mono tabular-nums">
                    {formatBytes(item.size)} • Uploading to secure storage...
                  </p>
                </div>
              </div>

              {item.status === 'error' && (
                <div className="flex items-center gap-2 text-destructive text-xs">
                  <span>{item.error}</span>
                  <button
                    type="button"
                    onClick={() => handleDismissFailedUpload(item.id)}
                    className="p-1 text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Uploaded Files List */}
      {reports.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-foreground px-1">
            <span>Attached Medical Documents ({reports.length})</span>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono font-semibold">
              Encrypted &amp; Stored
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {reports.map((report) => {
              const isPdf = report.fileType.includes('pdf') || report.fileName.endsWith('.pdf')
              return (
                <div
                  key={report.id}
                  className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 shadow-subtle"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={cn(
                        'h-10 w-10 rounded-xl flex items-center justify-center shrink-0 text-white shadow-subtle',
                        isPdf ? 'bg-primary' : 'bg-emerald-700'
                      )}
                    >
                      {isPdf ? (
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <FileImage className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {report.fileName}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono tabular-nums">
                        <span>{formatBytes(report.fileSize)}</span>
                        <span>•</span>
                        <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-0.5 font-sans font-medium">
                          <CheckCircle2 className="h-3 w-3" /> Ready for Doctor Review
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(report.id)}
                    aria-label={`Remove ${report.fileName}`}
                    className="p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
