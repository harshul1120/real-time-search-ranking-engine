'use client'

import { useEffect, useState } from 'react'

type Row = {
  result_id: string
  score: number
  click_count: number
  query?: string
}

export default function AnalyticsPage() {
  const [data, setData] = useState<Row[]>([])

  useEffect(() => {
    fetch('/api/rankings')
      .then((r) => r.json())
      .then(setData)
  }, [])

  const max = Math.max(
    ...data.map((d) => d.click_count),
    1
  )

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-2xl mx-auto">

        <a
          href="/search"
          className="text-gray-400 text-sm"
        >
          ← Back
        </a>

        <h1 className="text-3xl font-bold mt-4 mb-8">
          Analytics Dashboard
        </h1>

        <div className="space-y-4">
          {data.map((row, i) => (
            <div
              key={i}
              className="bg-zinc-900 rounded-xl p-4"
            >
              <div className="flex justify-between mb-2">
                <span>{row.result_id}</span>
                <span>{row.click_count} clicks</span>
              </div>

              <div className="w-full h-3 bg-zinc-800 rounded">
                <div
                  className="bg-blue-500 h-3 rounded"
                  style={{
                    width: `${(row.click_count / max) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}