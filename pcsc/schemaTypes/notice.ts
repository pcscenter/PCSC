export default {
  name: 'notice',
  title: 'Notice Board',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Notice Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'date',
      title: 'Date Posted',
      type: 'date',
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'content',
      title: 'Notice Content',
      type: 'text',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'isImportant',
      title: 'Highlight as Important / Urgent?',
      type: 'boolean',
      initialValue: false,
    },
  ],
}