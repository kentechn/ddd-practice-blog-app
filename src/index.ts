import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import articleRouter from './presentation/routes/article-router.js'
import { logger } from 'hono/logger'

const app = new Hono()

app.use('*', logger())

app.route('/articles', articleRouter)

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

serve({
  fetch: app.fetch,
  port: 3001
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
