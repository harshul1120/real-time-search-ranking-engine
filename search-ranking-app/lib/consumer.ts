import { kafka } from './kafka'
import pool from './db'
import redis from './redis'

const consumer = kafka.consumer({
  groupId: 'ranking-group',
})

async function updateRanking(resultId: string, query: string) {
  await pool.query(
    `
    INSERT INTO results_ranking (
      result_id,
      query,
      click_count,
      score,
      last_clicked
    )
    VALUES ($1, $2, 1, 1, NOW())

    ON CONFLICT (result_id, query)

    DO UPDATE SET
      click_count = results_ranking.click_count + 1,
      last_clicked = NOW(),
      score =
      (results_ranking.click_count + 1)
      *
      (
        1.0 /
        (
          EXTRACT(EPOCH FROM NOW() - results_ranking.last_clicked)
          / 86400 + 1
        )
      )
    `,
    [resultId, query]
  )

  const rankings = await pool.query(
    `
    SELECT result_id, score, click_count
    FROM results_ranking
    WHERE query = $1
    ORDER BY score DESC
    `,
    [query]
  )

  await redis.set(query, JSON.stringify(rankings.rows))
}

async function startConsumer() {
  await consumer.connect()

  await consumer.subscribe({
    topic: 'click-events',
    fromBeginning: true,
  })

  console.log('✅ Kafka consumer running')

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        const raw = message.value?.toString()

        if (!raw) return

        const parsed = JSON.parse(raw)

        const { resultId, query } = parsed

        await updateRanking(resultId, query)

        console.log(`✅ Updated ranking for ${resultId}`)
      } catch (err) {
        console.error('Consumer error:', err)
      }
    },
  })
}

startConsumer()