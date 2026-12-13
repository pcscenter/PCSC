export default {
  name: 'gallery',
  title: 'Photo Gallery',
  type: 'document',
  fields: [
    {
      name: 'caption',
      title: 'Event Caption / Description',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true, // Enables visual cropping controls in Sanity
      },
      validation: (Rule: any) => Rule.required(),
    },
  ],
}