import express from 'express'

const app = express()

app.get('/api', (_req, res) => {
  res.status(200).json({ status: 'ok' })
})

export default app;