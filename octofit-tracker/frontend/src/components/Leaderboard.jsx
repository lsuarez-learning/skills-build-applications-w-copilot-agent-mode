import ResourceTable from './ResourceTable.jsx'
export default function Leaderboard() {
  return <ResourceTable component="leaderboard" title="Leaderboard" description="Points, progress, and a little friendly pressure." columns={[{ key: 'rank', label: 'Rank', format: (_record, index) => index + 1 }, { key: 'user', label: 'Athlete', format: (record) => record.user?.username || record.username || '-' }, { key: 'team', label: 'Team', format: (record) => record.team?.name || '-' }, { key: 'points', label: 'Points' }]} />
}