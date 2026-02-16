'use client'

import { FileText, Trash2, Calendar, HardDrive } from 'lucide-react'
import { Document } from '@/types'
import { cn, formatBytes } from '@/lib/utils'

interface DocumentCardProps {
  document: Document
  onDelete: (id: string) => void
  searchQuery?: string
}

export function DocumentCard({ document, onDelete, searchQuery }: DocumentCardProps) {
  const highlightText = (text: string, query: string) => {
    if (!query) return text.slice(0, 150) + '...'
    
    const lowerText = text.toLowerCase()
    const lowerQuery = query.toLowerCase()
    const index = lowerText.indexOf(lowerQuery)
    
    if (index === -1) return text.slice(0, 150) + '...'
    
    const start = Math.max(0, index - 40)
    const end = Math.min(text.length, index + query.length + 40)
    const before = text.slice(start, index)
    const match = text.slice(index, index + query.length)
    const after = text.slice(index + query.length, end)
    
    return (
      <>
        {start > 0 && '...'}
        {before}
        <mark className="bg-emerald-400/30 text-emerald-100 px-0.5 rounded">{match}</mark>
        {after}
        {end < text.length && '...'}
      </>
    )
  }

  return (
    <div className="group relative bg-white/5 border border-emerald-500/20 rounded-lg p-4 hover:bg-white/8 hover:border-emerald-500/40 transition-all duration-150">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="p-2 bg-emerald-400/10 rounded-lg shrink-0">
            <FileText className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-white text-sm truncate" title={document.name}>
              {document.name}
            </h3>
            <div className="flex items-center gap-3 mt-1 text-xs text-emerald-300/70">
              <span className="flex items-center gap-1">
                <HardDrive className="w-3 h-3" />
                {formatBytes(document.size)}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(document.dateAdded).toLocaleDateString()}
              </span>
            </div>
            <p className="mt-2 text-xs text-emerald-100/60 line-clamp-2 font-mono">
              {highlightText(document.text, searchQuery || '')}
            </p>
          </div>
        </div>
        <button
          onClick={() => onDelete(document.id)}
          className="opacity-0 group-hover:opacity-100 p-1.5 text-emerald-300/50 hover:text-red-400 hover:bg-red-400/10 rounded transition-all duration-150 shrink-0"
          aria-label="Delete document"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}