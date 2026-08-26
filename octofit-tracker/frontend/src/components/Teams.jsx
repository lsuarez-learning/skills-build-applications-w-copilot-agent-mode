import ResourceTable from './ResourceTable.jsx'
export default function Teams() {
  return <ResourceTable component="teams" title="Teams" description="The groups turning individual goals into shared momentum." columns={[{ key: 'name', label: 'Team' }, { key: 'description', label: 'About' }, { key: 'members', label: 'Members', format: (record) => Array.isArray(record.members) ? record.members.length : '-' }]} />
}