'use client'

import { useState, useEffect, useMemo } from 'react'
import { Search, FileText, LayoutDashboard, Settings as SettingsIcon, Download, Filter, X } from 'lucide-react'
import { FileUploader } from '@/components/FileUploader'
import { DocumentCard } from '@/components/DocumentCard'
import { Toast } from '@/components/Toast'
import { Dashboard } from '@/components/Dashboard'
import { Settings } from '@/components/Settings'
import { Document, Tab } from '@/types'
import { cn, downloadCSV, extractSnippet } from '@/lib/utils'
import Fuse from 'fuse.js'

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchMode, setSearchMode] = useState<'regex' | 'fuzzy'>('regex')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [userName, setUserName] = useState('Researcher')
  const [darkMode, setDarkMode] = useState(true)
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date')

  useEffect(() => {
    const savedDocs = localStorage.getItem('localdoc-documents')
    const savedUser = localStorage.getItem('localdoc-user')
    
    if (savedDocs) {
      setDocuments(JSON.parse(savedDocs))
    } else {
      setDocuments([
        {
          id: 'doc-001',
          name: 'Epstein_Flight_Manifest_2019.pdf',
          type: 'application/pdf',
          size: 2840000,
          text: 'Flight logs indicate travel between Palm Beach, New York, and Little St. James Island. Passenger manifest includes VIP individuals. Departure time: 14:30 EST. Aircraft: Gulfstream G650. Pilot signature: David Rodgers.',
          dateAdded: '2024-03-15T10:30:00Z',
          status: 'processed'
        },
        {
          id: 'doc-002',
          name: 'Corporate_Email_Dump_Q4.txt',
          type: 'text/plain',
          size: 4500000,
          text: 'From: sarah.chen@company.com\nTo: legal@company.com\nSubject: Compliance Review\nWe need to review the offshore accounts before the audit next week. The documents are in the secure drive.',
          dateAdded: '2024-03-14T16:45:00Z',
          status: 'processed'
        },
        {
          id: 'doc-003',
          name: 'Panama_Papers_Excerpt.csv',
          type: 'text/csv',
          size: 1200000,
          text: 'Entity,Director,Date,Amount\nShell Corp Ltd,John Doe,2019-04-15,$2,400,000\nOffshore Holdings,Jane Smith,2019-05-22,$8,100,000\nHidden Assets LLC,Robert Johnson,2019-06-30,$1,200,000',
          dateAdded: '2024-03-13T09:15:00Z',
          status: 'processed'
        },
        {
          id: 'doc-004',
          name: 'Pentagon_UFO_Reports_2023.pdf',
          type: 'application/pdf',
          size: 5600000,
          text: 'Unidentified Aerial Phenomena (UAP) observed near naval training areas. Object demonstrated capabilities beyond known aircraft technology. Speed estimated at Mach 3 with no visible propulsion.',
          dateAdded: '2024-03-12T14:20:00Z',
          status: 'processed'
        },
        {
          id: 'doc-005',
          name: 'Theranos_Internal_Memos.txt',
          type: 'text/plain',
          size: 890000,
          text: 'CONFIDENTIAL: Edison device accuracy rates are significantly below promised thresholds. We need to delay the Walgreens rollout until we can address the hematology discrepancies.',
          dateAdded: '2024-03-11T11:00:00Z',
          status: 'processed'
        },
        {
          id: 'doc-006',
          name: 'Cambridge_Analytica_Data_Sample.json',
          type: 'application/json',
          size: 2100000,
          text: '{"user_id": 89234, "traits": ["political_conservative", "gun_owner", "anti_establishment"], "psychographic_profile": "high_neuroticism", "target_ads": ["brexit_leave", "trump_2016"]}',
          dateAdded: '2024-03-10T08:30:00Z',
          status: 'processed'
        },
        {
          id: 'doc-007',
          name: 'Wirecard_Audit_2020.pdf',
          type: 'application/pdf',
          size: 4200000,
          text: 'Audit findings indicate missing €1.9 billion in cash reserves. Trustee accounts in Philippines appear fictitious. Recommend immediate suspension of trading and forensic accounting investigation.',
          dateAdded: '2024-03-09T15:45:00Z',
          status: 'processed'
        },
        {
          id: 'doc-008',
          name: 'FTX_Balance_Sheet_Leak.txt',
          type: 'text/plain',
          size: 1500000,
          text: 'Assets: $900M liquid, $5.5B illiquid\nLiabilities: $8.9B customer funds\nGap: $8B shortfall\nRelated party loans: $1B to Alameda Research\nPersonal loans to executives: $1.5B',
          dateAdded: '2024-03-08T12:00:00Z',
          status: 'processed'
        },
        {
          id: 'doc-009',
          name: 'Enron_Emails_Sample.mbox',
          type: 'text/plain',
          size: 3200000,
          text: 'From: jeff.skilling@enron.com\nDate: 2001-08-15\nSubject: RE: Raptor restructuring\nWe need to hide the losses in the SPEs. Move the debt to off-books entities before Q3 earnings call.',
          dateAdded: '2024-03-07T10:15:00Z',
          status: 'processed'
        },
        {
          id: 'doc-010',
          name: 'Snowden_NSA_Files_Excerpt.pdf',
          type: 'application/pdf',
          size: 1800000,
          text: 'PRISM collection program: Direct server access to Microsoft, Google, Facebook, Apple. FISA Court orders rubber-stamped. 91% of intercepted communications belong to non-targets.',
          dateAdded: '2024-03-06T09:00:00Z',
          status: 'processed'
        },
        {
          id: 'doc-011',
          name: 'Paradise_Papers_Financial.txt',
          type: 'text/plain',
          size: 2600000,
          text: 'Beneficial ownership traced to Minister of Finance. Assets held through Bermuda trust structure. Undisclosed income from state contracts routed through shell companies in Cayman Islands.',
          dateAdded: '2024-03-05T14:30:00Z',
          status: 'processed'
        },
        {
          id: 'doc-012',
          name: 'WikiLeaks_Cable_Gate_2009.txt',
          type: 'text/plain',
          size: 1400000,
          text: 'SECRET//NOFORN\nAmbassador reports concerns about host government corruption. Minister requesting bribes for infrastructure contracts. Human rights violations documented in eastern provinces.',
          dateAdded: '2024-03-04T11:20:00Z',
          status: 'processed'
        }
      ])
    }
    
    if (savedUser) {
      setUserName(savedUser)
    }
    
    setTimeout(() => setLoading(false), 600)
  }, [])

  useEffect(() => {
    localStorage.setItem('localdoc-documents', JSON.stringify(documents))
  }, [documents])

  useEffect(() => {
    localStorage.setItem('localdoc-user', userName)
  }, [userName])

  const handleFileProcessed = (fileData: { name: string; type: string; size: number; text: string }) => {
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      name: fileData.name,
      type: fileData.type,
      size: fileData.size,
      text: fileData.text,
      dateAdded: new Date().toISOString(),
      status: 'processed'
    }
    setDocuments(prev => [...prev, newDoc])
    setToast({ message: `Processed ${fileData.name}`, type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleDelete = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id))
    setToast({ message: 'Document removed', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleClearAll = () => {
    setDocuments([])
    setToast({ message: 'All data cleared', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const filteredDocuments = useMemo(() => {
    let filtered = documents
    
    if (searchQuery) {
      if (searchMode === 'regex') {
        try {
          const regex = new RegExp(searchQuery, 'i')
          filtered = documents.filter(d => regex.test(d.text) || regex.test(d.name))
        } catch {
          filtered = documents.filter(d => 
            d.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        }
      } else {
        const fuse = new Fuse(documents, {
          keys: ['name', 'text'],
          threshold: 0.3,
          includeScore: true
        })
        const results = fuse.search(searchQuery)
        filtered = results.map(r => r.item)
      }
    }
    
    return [...filtered].sort((a, b) => {
      if (sortBy === 'date') return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'size') return b.size - a.size
      return 0
    })
  }, [documents, searchQuery, searchMode, sortBy])

  const handleExportResults = () => {
    if (filteredDocuments.length === 0) {
      setToast({ message: 'No results to export', type: 'error' })
      return
    }
    
    const data = filteredDocuments.map(d => ({
      filename: d.name,
      matched_snippet: extractSnippet(d.text, searchQuery, 80),
      date_added: new Date(d.dateAdded).toLocaleDateString(),
      file_size: `${(d.size / 1024).toFixed(1)} KB`
    }))
    
    downloadCSV(data, `search-results-${new Date().toISOString().split('T')[0]}.csv`)
    setToast({ message: 'Results exported to CSV', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const tabs = [
    { id: 'home' as Tab, label: 'Search', icon: Search },
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings' as Tab, label: 'Settings', icon: SettingsIcon },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 h-12 border-b border-emerald-500/20 bg-emerald-950/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-white tracking-tight">LocalDoc Grep</span>
          </div>
          
          <nav className="flex items-center gap-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150',
                  activeTab === tab.id
                    ? 'bg-emerald-400/10 text-emerald-400'
                    : 'text-emerald-100/60 hover:text-emerald-100 hover:bg-white/5'
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 border border-emerald-500/20 rounded-lg p-6">
              <h1 className="text-xl font-semibold text-white mb-1">Document Search</h1>
              <p className="text-sm text-emerald-300/60 mb-4">Search across {documents.length.toLocaleString()} local documents without uploading to servers</p>
              
              <FileUploader 
                onFileProcessed={handleFileProcessed}
                onError={(msg) => {
                  setToast({ message: msg, type: 'error' })
                  setTimeout(() => setToast(null), 3000)
                }}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="flex-1 w-full sm:w-auto relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400/60" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search documents (e.g., 'flight logs' or /\b\d{4}\b/)"
                  className="w-full h-9 pl-9 pr-9 bg-white/5 border border-emerald-500/20 rounded-lg text-sm text-white placeholder:text-emerald-300/40 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-300/40 hover:text-emerald-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="h-9 px-3 bg-white/5 border border-emerald-500/20 rounded-lg text-sm text-white focus:border-emerald-400 focus:outline-none"
                >
                  <option value="date" className="bg-emerald-900">Sort by Date</option>
                  <option value="name" className="bg-emerald-900">Sort by Name</option>
                  <option value="size" className="bg-emerald-900">Sort by Size</option>
                </select>
                
                <div className="flex items-center bg-white/5 border border-emerald-500/20 rounded-lg p-0.5">
                  <button
                    onClick={() => setSearchMode('regex')}
                    className={cn(
                      'px-3 py-1.5 text-xs font-medium rounded-md transition-all',
                      searchMode === 'regex' ? 'bg-emerald-400 text-emerald-950' : 'text-emerald-100/60 hover:text-emerald-100'
                    )}
                  >
                    Regex
                  </button>
                  <button
                    onClick={() => setSearchMode('fuzzy')}
                    className={cn(
                      'px-3 py-1.5 text-xs font-medium rounded-md transition-all',
                      searchMode === 'fuzzy' ? 'bg-emerald-400 text-emerald-950' : 'text-emerald-100/60 hover:text-emerald-100'
                    )}
                  >
                    Fuzzy
                  </button>
                </div>
                
                <button
                  onClick={handleExportResults}
                  disabled={filteredDocuments.length === 0}
                  className="h-9 px-3 flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-950 font-semibold text-sm rounded-lg shadow-lg shadow-emerald-500/25 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-32 skeleton rounded-lg" />
                ))}
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-emerald-500/20 rounded-lg">
                <FileText className="w-12 h-12 text-emerald-400/30 mx-auto mb-3" />
                <p className="text-white font-medium mb-1">
                  {searchQuery ? 'No matches found' : 'No documents yet'}
                </p>
                <p className="text-sm text-emerald-300/50 mb-4">
                  {searchQuery ? 'Try adjusting your search terms' : 'Upload your first document to get started'}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => document.getElementById('file-input')?.click()}
                    className="px-4 py-2 bg-emerald-400/10 hover:bg-emerald-400/20 border border-emerald-400/30 rounded-lg text-sm font-medium text-emerald-400 transition-colors"
                  >
                    Upload Document
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDocuments.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    document={doc}
                    onDelete={handleDelete}
                    searchQuery={searchQuery}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard documents={documents} searchQuery={searchQuery} />
        )}

        {activeTab === 'settings' && (
          <Settings
            documents={documents}
            userName={userName}
            onUserNameChange={setUserName}
            onClearData={handleClearAll}
            darkMode={darkMode}
            onDarkModeChange={setDarkMode}
          />
        )}
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}