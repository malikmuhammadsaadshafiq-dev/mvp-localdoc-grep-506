'use client'

import { FileText, Search, HardDrive, Clock, TrendingUp } from 'lucide-react'
import { Document } from '@/types'
import { formatBytes } from '@/lib/utils'

interface DashboardProps {
  documents: Document[]
  searchQuery: string
}

export function Dashboard({ documents, searchQuery }: DashboardProps) {
  const totalSize = documents.reduce((acc, doc) => acc + doc.size, 0)
  const pdfCount = documents.filter(d => d.type === 'application/pdf').length
  const textCount = documents.filter(d => d.type.startsWith('text/')).length
  const recentDocs = documents.slice(-5).reverse()
  
  const matchedDocs = searchQuery 
    ? documents.filter(d => d.text.toLowerCase().includes(searchQuery.toLowerCase())).length 
    : 0

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300/70 uppercase tracking-wider font-medium">Total Documents</p>
              <p className="text-2xl font-semibold text-white mt-1 font-variant-numeric tabular-nums">{documents.length}</p>
            </div>
            <div className="p-2 bg-emerald-400/10 rounded-lg">
              <FileText className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300/70 uppercase tracking-wider font-medium">Storage Used</p>
              <p className="text-2xl font-semibold text-white mt-1 font-variant-numeric tabular-nums">{formatBytes(totalSize)}</p>
            </div>
            <div className="p-2 bg-cyan-400/10 rounded-lg">
              <HardDrive className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300/70 uppercase tracking-wider font-medium">Search Matches</p>
              <p className="text-2xl font-semibold text-white mt-1 font-variant-numeric tabular-nums">{matchedDocs}</p>
            </div>
            <div className="p-2 bg-emerald-400/10 rounded-lg">
              <Search className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300/70 uppercase tracking-wider font-medium">Coverage</p>
              <p className="text-2xl font-semibold text-white mt-1 font-variant-numeric tabular-nums">
                {documents.length > 0 ? Math.round((matchedDocs / documents.length) * 100) : 0}%
              </p>
            </div>
            <div className="p-2 bg-cyan-400/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Document Types</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-emerald-100/70">PDF Documents</span>
              <span className="text-white font-medium tabular-nums">{pdfCount}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div 
                className="bg-emerald-400 h-1.5 rounded-full transition-all duration-300" 
                style={{ width: `${documents.length ? (pdfCount / documents.length) * 100 : 0}%` }}
              />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-emerald-100/70">Text Files</span>
              <span className="text-white font-medium tabular-nums">{textCount}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div 
                className="bg-cyan-400 h-1.5 rounded-full transition-all duration-300" 
                style={{ width: `${documents.length ? (textCount / documents.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentDocs.length === 0 ? (
              <p className="text-sm text-emerald-100/50 text-center py-4">No recent activity</p>
            ) : (
              recentDocs.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between text-sm py-2 border-b border-emerald-500/10 last:border-0">
                  <span className="text-emerald-100 truncate max-w-[200px]" title={doc.name}>{doc.name}</span>
                  <span className="text-emerald-300/50 text-xs">
                    {new Date(doc.dateAdded).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}