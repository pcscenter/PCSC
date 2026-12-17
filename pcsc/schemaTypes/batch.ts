export default {
  name: 'batch',
  title: 'Batches',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Batch Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'targetClass',
      title: 'Class / Target Exam',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'schedule',
      title: 'Schedule / Timings',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'venue',
      title: 'Venue / Address',
      type: 'text',
      rows: 2,
      description: 'Enter the full venue address (e.g., room number, building, landmark, city).',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'fees',
      title: 'Fees',
      type: 'string',
    },
    {
      name: 'status',
      title: 'Enrollment Status',
      type: 'string',
      options: {
        list: [
          { title: 'Open', value: 'open' },
          { title: 'Filling Fast', value: 'filling-fast' },
          { title: 'Closed', value: 'closed' },
        ],
      },
      initialValue: 'open',
    },
    {
      name: 'description',
      title: 'Notes / Details',
      type: 'text',
      rows: 3,
    },
  ],
}