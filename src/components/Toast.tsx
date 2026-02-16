'use client'

import { CheckCircle, XCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border',
        type === 'success' 
          ? 'bg-emerald-900/90 border-emerald-400/30 text-emerald-100' 
          : 'bg-red-900/90 border-red-400/30 text-red-100'
      )}>
        {type === 'success' ? (
          <CheckCircle className="w-4 h-4 text-emerald-400" />
        ) : (
          <XCircle className="w-4 h-4 text-red-400" />
        )}
        <span className="text-sm font-medium">{message}</span>
        <button 
          onClick={onClose}
          className="ml-2 p-1 hover:bg-white/10 rounded transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}