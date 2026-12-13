import { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import type { Notice } from '../types'

export default function NoticeBoard() {
    const [notices, setNotices] = useState<Notice[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        client
            .fetch<Notice[]>(`*[_type == "notice"] | order(date desc)`)
            .then((data) => {
                setNotices(data)
                setLoading(false)
            })
            .catch(console.error)
    }, [])

    if (loading) return <div className="p-4 text-gray-500">Loading notices...</div>

    return (
        <section className="max-w-4xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Notice Board</h2>
            <div className="space-y-4">
                {notices.map((n) => (
                    <div
                        key={n._id}
                        className={`p-4 rounded-lg border transition ${n.isImportant ? 'bg-amber-50 border-amber-400' : 'bg-white border-gray-200'
                            }`}
                    >
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-gray-500">{n.date}</span>
                            {n.isImportant && (
                                <span className="text-xs font-semibold bg-amber-200 text-amber-800 px-2 py-0.5 rounded">
                                    Urgent
                                </span>
                            )}
                        </div>
                        <h3 className="font-bold text-lg text-gray-900">{n.title}</h3>
                        <p className="mt-1 text-gray-700 whitespace-pre-line">{n.content}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}