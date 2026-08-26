import './App.css'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'

function App() {
  const location = useLocation()
  const currentPage = location.pathname === '/' ? 'Overview' : location.pathname.slice(1)
  const navigation = [
    ['/', 'Overview'],
    ['/activities', 'Activities'],
    ['/leaderboard', 'Leaderboard'],
    ['/teams', 'Teams'],
    ['/users', 'Users'],
    ['/workouts', 'Workouts'],
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <img src="/octofitapp-small.png" alt="OctoFit" />
          <span>OctoFit <small>TRACKER</small></span>
        </NavLink>
        <p className="eyebrow">Your training desk</p>
        <nav aria-label="Main navigation">
          {navigation.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'} className="nav-link">
              <span className="nav-mark" aria-hidden="true" />{label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="pulse" />
          <span>Team mode<br /><strong>Ready to move</strong></span>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div><p className="eyebrow">OctoFit / {currentPage}</p><h1>{currentPage}</h1></div>
          <div className="status-chip"><span className="pulse" /> Active season</div>
        </header>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/users" element={<Users />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  )
}

function Overview() {
  return <section className="overview">
    <div className="welcome-panel"><p className="eyebrow">Wednesday, 26 August</p><h2>Small steps.<br /><em>Strong rhythm.</em></h2><p>Keep the team moving and make today count.</p><NavLink className="primary-button" to="/activities">Log an activity <span aria-hidden="true">-&gt;</span></NavLink></div>
    <div className="overview-grid">
      <NavLink to="/leaderboard" className="metric-card accent-card"><span>TOP OF THE BOARD</span><strong>Leaderboard</strong><small>See who is setting the pace -&gt;</small></NavLink>
      <NavLink to="/workouts" className="metric-card"><span>TRAINING LIBRARY</span><strong>Workouts</strong><small>Find your next session -&gt;</small></NavLink>
      <NavLink to="/teams" className="metric-card"><span>COMMUNITY</span><strong>Teams</strong><small>Build momentum together -&gt;</small></NavLink>
    </div>
  </section>
}

export default App
