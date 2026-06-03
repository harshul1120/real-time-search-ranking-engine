import { NextRequest } from 'next/server'
import { producer } from '@/lib/kafka'

let isConnected = false

async function connectProducer() {
  if (!isConnected) {
    await producer.connect()
    isConnected = true
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectProducer()

    const body = await request.json()

    const { userId, resultId, query } = body

    if (!resultId || !query) {
      return new Response('Missing fields', {
        status: 400,
      })
    }

    const clickData = {
      userId,
      resultId,
      query,
      timestamp: Date.now(),
    }

    await producer.send({
      topic: 'click-events',
      messages: [
        {
          value: JSON.stringify(clickData),
        },
      ],
    })

    return Response.json({
      success: true,
    })
  } catch (err) {
    console.error(err)

    return new Response('Failed', {
      status: 500,
    })
  }
}