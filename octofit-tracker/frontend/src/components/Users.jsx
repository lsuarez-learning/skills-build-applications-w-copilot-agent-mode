import ResourceTable from './ResourceTable.jsx'
export default function Users() {
  return <ResourceTable component="users" title="Users" description="Your crew, ready for the next challenge." columns={[{ key: 'username', label: 'Username' }, { key: 'email', label: 'Email' }, { key: 'profile', label: 'Profile', format: (record) => record.profile?.name || record.profile?.displayName || '-' }]} />
}