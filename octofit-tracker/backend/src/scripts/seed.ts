import { Activity, Leaderboard, Team, User, Workout } from '../models/index.js'
import { connectDatabase, disconnectDatabase } from '../config/database.js'

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await connectDatabase()
    await Promise.all([User.deleteMany({}), Team.deleteMany({}), Activity.deleteMany({}), Leaderboard.deleteMany({}), Workout.deleteMany({})])

    const users = await User.create([
      { username: 'maya.runner', email: 'maya@example.com', profile: { firstName: 'Maya', lastName: 'Rivera', fitnessLevel: 'intermediate' } },
      { username: 'jordan.strength', email: 'jordan@example.com', profile: { firstName: 'Jordan', lastName: 'Lee', fitnessLevel: 'advanced' } },
      { username: 'sam.walks', email: 'sam@example.com', profile: { firstName: 'Sam', lastName: 'Patel', fitnessLevel: 'beginner' } },
    ])
    const teams = await Team.create([
      { name: 'Trail Blazers', description: 'After-school running and walking team', members: [users[0]._id, users[2]._id] },
      { name: 'Power Pack', description: 'Strength and conditioning team', members: [users[1]._id] },
    ])
    await Activity.create([
      { user: users[0]._id, type: 'running', durationMinutes: 32, points: 64, performedAt: new Date('2026-08-24') },
      { user: users[1]._id, type: 'strength', durationMinutes: 45, points: 90, performedAt: new Date('2026-08-25') },
      { user: users[2]._id, type: 'walking', durationMinutes: 28, points: 28, performedAt: new Date('2026-08-23') },
    ])
    await Leaderboard.create([
      { user: users[1]._id, team: teams[1]._id, points: 420, rank: 1 },
      { user: users[0]._id, team: teams[0]._id, points: 365, rank: 2 },
      { user: users[2]._id, team: teams[0]._id, points: 210, rank: 3 },
    ])
    await Workout.create([
      { title: 'Foundations Circuit', description: 'Build full-body strength with controlled movements.', fitnessLevel: 'beginner', durationMinutes: 20, exercises: ['Squats', 'Incline push-ups', 'Plank'] },
      { title: 'Tempo Run Builder', description: 'Alternate steady running with focused tempo intervals.', fitnessLevel: 'intermediate', durationMinutes: 30, exercises: ['Warm-up jog', 'Tempo intervals', 'Cool-down walk'] },
      { title: 'Power Ladder', description: 'A challenging strength session for experienced athletes.', fitnessLevel: 'advanced', durationMinutes: 40, exercises: ['Lunges', 'Burpees', 'Mountain climbers'] },
    ])
    console.log('Database seeding complete')
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exitCode = 1
  } finally {
    await disconnectDatabase()
  }
}

void seedDatabase()
