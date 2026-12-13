import { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import type{ GalleryItem } from '../types'

export default function Gallery() {
  const [images, setImages] = useState<GalleryItem[]>([])

  useEffect(() => {
    client
      .fetch<GalleryItem[]>(
        `*[_type == "gallery"]{
          _id,
          caption,
          "imageUrl": image.asset->url
        }`
      )
      .then((data) => setImages(data))
      .catch(console.error)
  }, [])

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Photo Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((item) => (
          <div key={item._id} className="overflow-hidden rounded-lg border shadow-sm bg-white">
            <img src={item.imageUrl} alt={item.caption} className="w-full h-48 object-cover" />
            <p className="p-3 text-sm text-gray-600">{item.caption}</p>
          </div>
        ))}
      </div>
    </section>
  )
}