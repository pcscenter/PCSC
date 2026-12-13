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