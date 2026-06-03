import { NextRequest } from 'next/server'
import redis from '@/lib/redis'
import pool from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const q = searchParams.get('q')

    if (!q) {
      return new Response('Missing query', {
        status: 400,
      })
    }

    const cached = await redis.get(q)

    if (cached) {
      return Response.json({
        source: 'redis',
        results: JSON.parse(cached),
      })
    }

    const pgQuery = await pool.query(
      `
      SELECT result_id, score, click_count
      FROM results_ranking
      WHERE query = $1
      ORDER BY score DESC
      `,
      [q]
    )

    return Response.json({
      source: 'postgres',
      results: pgQuery.rows,
    })
  } catch (err) {
    console.error(err)

    return new Response('Search failed', {
      status: 500,
    })
  }
}