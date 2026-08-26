import ResourceTable from './ResourceTable.jsx'
export default function Activities() {
  return <ResourceTable component="activities" title="Activities" description="A clear view of every effort logged by the squad." columns={[{ key: 'type', label: 'Activity' }, { key: 'duration', label: 'Duration' }, { key: 'calories', label: 'Calories' }, { key: 'user', label: 'Athlete', format: (record) => record.user?.username || record.username || '-' }]} />
}