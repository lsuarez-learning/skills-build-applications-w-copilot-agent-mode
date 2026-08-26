import { Router, type Request, type Response } from 'express'
import { Activity, Leaderboard, Team, User, Workout } from '../models/index.js'

function createResourceRouter(collection: { find: Function; findById: Function; create: Function }) {
  const router = Router()

  router.get('/', async (_request: Request, response: Response) => {
    try {
      const records = await collection.find().lean()
      response.json(records)
    } catch (error) {
      response.status(500).json({ error: 'Unable to fetch records', details: error instanceof Error ? error.message : 'Unknown error' })
    }
  })

  router.get('/:id', async (request: Request, response: Response) => {
    try {
      const record = await collection.findById(request.params.id).lean()
      if (!record) {
        response.status(404).json({ error: 'Record not found' })
        return
      }
      response.json(record)
    } catch (error) {
      response.status(400).json({ error: 'Invalid record id' })
    }
  })

  router.post('/', async (request: Request, response: Response) => {
    try {
      const record = await collection.create(request.body)
      response.status(201).json(record)
    } catch (error) {
      response.status(400).json({ error: 'Unable to create record', details: error instanceof Error ? error.message : 'Unknown error' })
    }
  })

  return router
}

export const userRoutes = createResourceRouter(User)
export const teamRoutes = createResourceRouter(Team)
export const activityRoutes = createResourceRouter(Activity)
export const workoutRoutes = createResourceRouter(Workout)

export const leaderboardRoutes = Router()
leaderboardRoutes.get('/', async (_request, response) => {
  try {
    const records = await Leaderboard.find().sort({ points: -1 }).populate('user', 'username profile').populate('team', 'name').lean()
    response.json(records)
  } catch (error) {
    response.status(500).json({ error: 'Unable to fetch leaderboard' })
  }
})
leaderboardRoutes.post('/', async (request, response) => {
  try {
    const record = await Leaderboard.create(request.body)
    response.status(201).json(record)
  } catch (error) {
    response.status(400).json({ error: 'Unable to create leaderboard record', details: error instanceof Error ? error.message : 'Unknown error' })
  }
})
