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
    setGeneralError(null)
    const fileArray = Array.from(files)

    if (reports.length + fileArray.length > 10) {
      setGeneralError('Maximum 10 medical reports can be attached to one inquiry.')
      return
    }

    for (const file of fileArray) {
      // 1. Check size limit
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setGeneralError(`"${file.name}" exceeds the 10\u00A0MB file limit.`)
        continue
      }

      // 2. Check file type
      const isAllowedType = ALLOWED_FILE_TYPES.includes(file.type)
      const ext = `.${file.name.split('.').pop()?.toLowerCase()}`
      const isAllowedExt = ALLOWED_EXTENSIONS.includes(ext)

      if (!isAllowedType && !isAllowedExt) {
        setGeneralError(`"${file.name}" is not an accepted format. Only PDF, JPG, and PNG are allowed.`)
        continue
      }

      const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      const queueItem: UploadProgressItem = {
        id: tempId,
        name: file.name,
        size: file.size,
        progress: 20,
        status: 'uploading',
      }

      setUploadingQueue((prev) => [...prev, queueItem])

      // Perform upload
      try {
        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!res.ok) {
          const errData = await res.json()
          throw new Error(errData.error || 'Failed to upload report.')
        }

        const data = await res.json()
        const uploadedFile: UploadedReportItem = data.file

        // Remove from uploading queue and add to reports list
        setUploadingQueue((prev) => prev.filter((p) => p.id !== tempId))
        onChange([...reports, uploadedFile])
      } catch (err: any) {
        setUploadingQueue((prev) =>
          prev.map((item) =>
            item.id === tempId
              ? { ...item, status: 'error', error: err.message || 'Upload failed' }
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
    if (disabled || !e.dataTransfer.files || e.dataTransfer.files.length === 0) return
    handleFiles(e.dataTransfer.files)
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
          'relative flex flex-col items-center justify-center p-8 sm:p-10 rounded-3xl border-2 border-dashed transition-all cursor-pointer text-center',
          isDragOver
            ? 'border-[#E85D42] bg-[#FFF5F2] ring-4 ring-[#E85D42]/10'
            : 'border-[#D8D2C7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 hover:bg-[#FFF5F2] hover:border-[#E85D42]/40',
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

        <div className="h-14 w-14 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center mb-3.5 text-[#E85D42] shadow-subtle">
          <UploadCloud className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="text-sm font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-1">
          Drag and drop medical reports here
        </p>
        <p className="text-xs text-[#6E675F] dark:text-[#A69E94] mb-3">
          or{' '}
          <span className="text-[#E85D42] font-semibold underline underline-offset-2">
            browse from your device
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#6E675F] dark:text-[#A69E94]">
          <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-white/10 font-mono border border-[#EFECE6] dark:border-white/10">
            PDF, JPG, PNG
          </span>
          <span>•</span>
          <span className="font-mono">Max 10&nbsp;MB per file</span>
          <span>•</span>
          <span>Up to 10 files</span>
        </div>
      </div>

      {/* Error notification */}
      {generalError && (
        <div
          role="alert"
          aria-live="polite"
          className="p-3.5 rounded-2xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300 flex items-start gap-2.5 shadow-subtle"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
          <div className="flex-1">{generalError}</div>
          <button
            type="button"
            onClick={() => setGeneralError(null)}
            className="text-red-500 hover:text-red-700"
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
              className="p-3.5 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] flex items-center justify-between gap-3 text-xs shadow-subtle"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <Loader2 className="h-4 w-4 text-[#E85D42] animate-spin shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[#1E1A14] dark:text-[#F4F0E8] truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#6E675F] font-mono tabular-nums">
                    {formatBytes(item.size)} • Uploading…
                  </p>
                </div>
              </div>

              {item.status === 'error' && (
                <div className="flex items-center gap-2 text-red-600 text-xs">
                  <span>{item.error}</span>
                  <button
                    type="button"
                    onClick={() => handleDismissFailedUpload(item.id)}
                    className="p-1 text-[#A69E94] hover:text-red-600"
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
          <div className="flex items-center justify-between text-xs font-bold text-[#1E1A14] dark:text-[#F4F0E8] px-1">
            <span>Attached Medical Records ({reports.length})</span>
            <span className="text-[11px] text-[#2D5A43] dark:text-[#366A50] font-mono font-semibold">
              Encrypted &amp; Stored
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {reports.map((report) => {
              const isPdf = report.fileType.includes('pdf') || report.fileName.endsWith('.pdf')
              return (
                <div
                  key={report.id}
                  className="p-3.5 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] flex items-center justify-between gap-3 shadow-subtle hover:shadow-warm-card transition-shadow"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={cn(
                        'h-10 w-10 rounded-xl flex items-center justify-center shrink-0 text-white shadow-subtle',
                        isPdf ? 'bg-[#E85D42]' : 'bg-[#2D5A43]'
                      )}
                    >
                      {isPdf ? (
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <FileImage className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] truncate">
                        {report.fileName}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] text-[#6E675F] dark:text-[#A69E94] font-mono tabular-nums">
                        <span>{formatBytes(report.fileSize)}</span>
                        <span>•</span>
                        <span className="text-[#2D5A43] dark:text-[#366A50] flex items-center gap-0.5 font-sans font-medium">
                          <CheckCircle2 className="h-3 w-3" /> Ready
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(report.id)}
                    aria-label={`Remove ${report.fileName}`}
                    className="p-2 rounded-xl text-[#A69E94] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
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
