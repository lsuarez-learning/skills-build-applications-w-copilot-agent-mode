import ResourceTable from './ResourceTable.jsx'
export default function Workouts() {
  return <ResourceTable component="workouts" title="Workouts" description="Curated sessions for wherever your energy is today." columns={[{ key: 'name', label: 'Workout' }, { key: 'type', label: 'Type' }, { key: 'duration', label: 'Duration' }, { key: 'difficulty', label: 'Level' }]} />
}