import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE_BYTES } from '@/lib/inquiry-schema'
import { v4 as uuidv4 } from 'uuid'

// Private directory for uploaded medical reports (outside public web root)
const PRIVATE_STORAGE_DIR = join(process.cwd(), 'storage', 'medical-reports')

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided.' },
        { status: 400 }
      )
    }

    // 1. Server-side File Size Validation
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'File size exceeds the 10 MB limit. Please choose a smaller file.' },
        { status: 400 }
      )
    }

    // 2. Server-side MIME Type Validation
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return NextResponse.json(
        {
          error: 'Unsupported file type. Only PDF, JPG, JPEG, and PNG files are allowed.',
        },
        { status: 400 }
      )
    }

    // Ensure directory exists
    await mkdir(PRIVATE_STORAGE_DIR, { recursive: true })

    // Generate sanitized unique file name
    const fileId = uuidv4()
    const sanitizedOriginalName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const extension = sanitizedOriginalName.split('.').pop()?.toLowerCase() || 'pdf'
    const storedFileName = `${Date.now()}_${fileId}.${extension}`
    const targetFilePath = join(PRIVATE_STORAGE_DIR, storedFileName)

    // Write file to private storage
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    await writeFile(targetFilePath, buffer)

    return NextResponse.json({
      success: true,
      file: {
        id: fileId,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        storagePath: storedFileName,
        uploadedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error('File upload error:', error)
    return NextResponse.json(
      { error: 'Failed to securely upload file. Please try again.' },
      { status: 500 }
    )
  }
}
