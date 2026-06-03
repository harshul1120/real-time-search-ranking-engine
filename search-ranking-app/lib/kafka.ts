import { Kafka } from 'kafkajs'

export const kafka = new Kafka({
  clientId: 'search-ranking-app',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
})

export const producer = kafka.producer()