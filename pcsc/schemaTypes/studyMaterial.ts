export default {
  name: 'studyMaterial',
  title: 'Study Materials',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Document Title (e.g. Class 12 Organic Chemistry Notes)',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'classCategory',
      title: 'Class Category',
      type: 'string',
      options: {
        list: [
          { title: 'Class IX', value: 'Class IX' },
          { title: 'Class X', value: 'Class X' },
          { title: 'Class XI', value: 'Class XI' },
          { title: 'Class XII', value: 'Class XII' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'pdfFile',
      title: 'Upload PDF Document',
      type: 'file',
      options: {
        accept: '.pdf',
      },
      validation: (Rule: any) => Rule.required(),
    },
  ],
}