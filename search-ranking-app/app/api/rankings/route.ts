import pool from '@/lib/db'

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT result_id, query, score, click_count
      FROM results_ranking
      ORDER BY score DESC
      LIMIT 20
    `)

    return Response.json(result.rows)
  } catch (err) {
    console.error(err)

    return new Response('Failed', {
      status: 500,
    })
  }
}