export interface Notice {
  _id: string
  title: string
  date: string
  content: string
  isImportant?: boolean
}

export interface StudyMaterial {
  _id: string
  title: string
  classCategory: string
  pdfUrl: string
}

export interface GalleryItem {
  _id: string
  caption: string
  imageUrl: string
}

export interface Batch {
  _id: string
  title: string
  targetClass: string
  schedule: string
  fees?: string
  status?: 'open' | 'filling-fast' | 'closed'
  description?: string
}