export interface Document {
  id: string
  name: string
  type: string
  size: number
  text: string
  dateAdded: string
  status: 'processing' | 'processed' | 'error'
}

export interface SearchResult {
  document: Document
  matches: string[]
  score?: number
}

export type Tab = 'home' | 'dashboard' | 'settings'