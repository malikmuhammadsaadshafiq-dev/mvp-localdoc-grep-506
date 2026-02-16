'use client'

import { useState } from 'react'
import { Moon, Sun, Download, Trash2, ExternalLink, User } from 'lucide-react'
import { cn, downloadCSV } from '@/lib/utils'
import { Document } from '@/types'

interface SettingsProps {
  documents: Document[]
  userName: string
  onUserNameChange: (name: string) => void
  onClearData: () => void
  darkMode: boolean
  onDarkModeChange: (value: boolean) => void
}

export function Settings({ 
  documents, 
  userName, 
  onUserNameChange, 
  onClearData,
  darkMode,
  onDarkModeChange 
}: SettingsProps) {
  const [showConfirmClear, setShowConfirmClear] = useState(false)

  const handleExport = () => {
    const data = documents.map(d => ({
      filename: d.name,
      type: d.type,
      size_bytes: d.size.toString(),
      date_added: d.dateAdded,
      content_preview: d.text.slice(0, 500).replace(/\n/g, ' ')
    }))
    
    downloadCSV(data, `localdoc-export-${new Date().toISOString().split('T')[0]}.csv`)
  }

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(documents, null, 2))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-5 h-5 text-emerald-400" /> : <Sun className="w-5 h-5 text-emerald-400" />}
            <div>
              <p className="text-sm font-medium text-white">Dark Mode</p>
              <p className="text-xs text-emerald-300/60">Always on for Aurora theme</p>
            </div>
          </div>
          <button
            onClick={() => onDarkModeChange(!darkMode)}
            className={cn(
              'w-11 h-6 rounded-full transition-colors duration-200',
              darkMode ? 'bg-emerald-400' : 'bg-white/20'
            )}
          >
            <span className={cn(
              'block w-4 h-4 bg-white rounded-full transition-transform duration-200 mt-1 ml-1',
              darkMode ? 'translate-x-5' : 'translate-x-0'
            )} />
          </button>
        </div>
      </div>

      <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-emerald-100 mb-1.5">Display Name</label>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-400 absolute ml-3 pointer-events-none" />
              <input
                type="text"
                value={userName}
                onChange={(e) => onUserNameChange(e.target.value)}
                className="w-full h-9 pl-9 pr-3 bg-white/5 border border-emerald-500/20 rounded-md text-sm text-white placeholder:text-emerald-300/40 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                placeholder="e.g., Investigative Reporter"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Data Management</h3>
        <div className="space-y-3">
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-400/10 hover:bg-emerald-400/20 border border-emerald-400/30 rounded-lg text-sm font-medium text-emerald-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export to CSV
          </button>
          
          <button
            onClick={handleCopyJSON}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-emerald-500/20 rounded-lg text-sm font-medium text-emerald-100 transition-colors"
          >
            Copy JSON to Clipboard
          </button>

          {!showConfirmClear ? (
            <button
              onClick={() => setShowConfirmClear(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-400/10 hover:bg-red-400/20 border border-red-400/30 rounded-lg text-sm font-medium text-red-200 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear All Data
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={onClearData}
                className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 rounded-lg text-sm font-medium text-white transition-colors"
              >
                Confirm Delete
              </button>
              <button
                onClick={() => setShowConfirmClear(false)}
                className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-emerald-500/20 rounded-lg text-sm font-medium text-emerald-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">About</h3>
        <div className="space-y-3 text-sm text-emerald-100/70">
          <p>LocalDoc Grep processes documents entirely in your browser. No data is uploaded to any server.</p>
          <div className="pt-3 border-t border-emerald-500/20">
            <p className="text-xs text-emerald-300/50 italic">
              Inspired by community feedback from journalists and researchers seeking private document analysis tools.
            </p>
            <div className="flex gap-4 mt-3">
              <a 
                href="https://reddit.com/r/SideProject/comments/1r13lxp/i_spent_6_days_and_3k_processing_13m_documents/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                r/SideProject <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href="https://reddit.com/r/opensource/comments/1r15e7h/i_built_lastsignal_a_selfhosted_endtoend/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                r/opensource <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}