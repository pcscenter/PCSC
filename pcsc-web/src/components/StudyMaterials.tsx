import { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import type{ StudyMaterial } from '../types'

export default function StudyMaterials() {
  const [materials, setMaterials] = useState<StudyMaterial[]>([])

  useEffect(() => {
    // GROQ query dereferences the asset URL
    client
      .fetch<StudyMaterial[]>(
        `*[_type == "studyMaterial"]{
          _id,
          title,
          classCategory,
          "pdfUrl": pdfFile.asset->url
        }`
      )
      .then((data) => setMaterials(data))
      .catch(console.error)
  }, [])

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Study Materials</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {materials.map((item) => (
          <div key={item._id} className="p-4 border rounded-lg bg-white shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {item.classCategory}
              </span>
              <h3 className="font-semibold text-lg mt-2 text-gray-900">{item.title}</h3>
            </div>
            {item.pdfUrl && (
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-center bg-blue-600 text-white font-medium py-2 px-4 rounded hover:bg-blue-700 transition"
              >
                Download PDF
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}