import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: '9xq4qlnq',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-01-01',
})