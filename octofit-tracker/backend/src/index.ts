import express from 'express'
import { connectDatabase } from './config/database.js'
import { activityRoutes, leaderboardRoutes, teamRoutes, userRoutes, workoutRoutes } from './routes/resourceRoutes.js'

const app = express()
const port = Number(process.env.PORT || 8000)

app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'octofit-tracker-api' })
})
app.use('/api/users', userRoutes)
app.use('/api/teams', teamRoutes)
app.use('/api/activities', activityRoutes)
app.use('/api/leaderboard', leaderboardRoutes)
app.use('/api/workouts', workoutRoutes)

async function startServer() {
  try {
    await connectDatabase()
    app.listen(port, () => {
      const codespaceName = process.env.CODESPACE_NAME
      const baseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : `http://localhost:${port}`
      console.log(`OctoFit Tracker API listening at ${baseUrl}`)
    })
  } catch (error) {
    console.error('Unable to start OctoFit Tracker API:', error)
    process.exit(1)
  }
}

void startServer()