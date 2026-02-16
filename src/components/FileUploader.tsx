'use client'

import { useState, useCallback } from 'react'
import { Upload, FileText, File } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploaderProps {
  onFileProcessed: (doc: { name: string; type: string; size: number; text: string }) => void
  onError: (message: string) => void
}

export function FileUploader({ onFileProcessed, onError }: FileUploaderProps) {
  const [dragActive, setDragActive] = useState(false)
  const [processing, setProcessing] = useState(false)

  const processFile = async (file: File) => {
    if (file.size > 50 * 1024 * 1024) {
      onError('File too large. Maximum size is 50MB.')
      return
    }

    setProcessing(true)
    
    try {
      let text = ''
      
      if (file.type === 'application/pdf') {
        const pdfjs = await import('pdfjs-dist')
        pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`
        
        const arrayBuffer = await file.arrayBuffer()
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise
        
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i)
          const content = await page.getTextContent()
          text += content.items.map((item: any) => item.str).join(' ') + '\n'
        }
      } else if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.csv') || file.name.endsWith('.json') || file.name.endsWith('.md')) {
        text = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = (e) => resolve(e.target?.result as string)
          reader.onerror = reject
          reader.readAsText(file)
        })
      } else {
        throw new Error('Unsupported file type. Please upload PDF or text files.')
      }
      
      onFileProcessed({
        name: file.name,
        type: file.type || 'text/plain',
        size: file.size,
        text: text.slice(0, 100000)
      })
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to process file')
    } finally {
      setProcessing(false)
    }
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    
    if (e.dataTransfer.files?.[0]) {
      processFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      processFile(e.target.files[0])
    }
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
      onDragLeave={() => setDragActive(false)}
      className={cn(
        'relative border-2 border-dashed rounded-lg p-8 transition-all duration-150',
        dragActive 
          ? 'border-emerald-400 bg-emerald-400/10' 
          : 'border-emerald-500/20 bg-white/5 hover:bg-white/8',
        processing && 'opacity-50 pointer-events-none'
      )}
    >
      <input
        type="file"
        accept=".pdf,.txt,.csv,.json,.md,.doc,.docx"
        onChange={handleChange}
        className="hidden"
        id="file-input"
      />
      <label 
        htmlFor="file-input" 
        className="flex flex-col items-center justify-center cursor-pointer gap-3"
      >
        {processing ? (
          <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
        ) : (
          <Upload className="w-8 h-8 text-emerald-400" />
        )}
        <div className="text-center">
          <p className="text-sm font-medium text-white">
            {processing ? 'Extracting text...' : 'Drop files here or click to browse'}
          </p>
          <p className="text-xs text-emerald-300/70 mt-1">
            Supports PDF, TXT, CSV, JSON, MD (max 50MB)
          </p>
        </div>
      </label>
    </div>
  )
}