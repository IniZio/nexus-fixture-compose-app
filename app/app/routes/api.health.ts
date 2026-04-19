import { createAPIFileRoute } from '@tanstack/start/api'
import postgres from 'postgres'

export const APIRoute = createAPIFileRoute('/api/health')({
  GET: async () => {
    let dbStatus = 'unknown'
    try {
      const sql = postgres(process.env.DATABASE_URL!)
      await sql`SELECT 1`
      await sql.end()
      dbStatus = 'connected'
    } catch {
      dbStatus = 'error'
    }
    return Response.json({ status: 'ok', db: dbStatus })
  },
})
