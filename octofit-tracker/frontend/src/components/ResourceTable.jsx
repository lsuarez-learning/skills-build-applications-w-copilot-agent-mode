import { useEffect, useState } from 'react'
import { fetchRecords } from '../api.js'

export default function ResourceTable({ component, title, description, columns }) {
  const [state, setState] = useState({ records: [], error: null, loading: true })

  useEffect(() => {
    const controller = new AbortController()
    fetchRecords(component, controller.signal).then(({ records, error }) => {
      setState({ records, error, loading: false })
    }).catch((error) => {
      if (error.name !== 'AbortError') setState({ records: [], error: error.message, loading: false })
    })
    return () => controller.abort()
  }, [component])

  return <section className="resource-view">
    <div className="section-intro"><div><p className="eyebrow">Live collection</p><h2>{title}</h2><p>{description}</p></div><span className="record-count">{state.records.length} records</span></div>
    {state.loading && <div className="empty-state">Loading {title.toLowerCase()}...</div>}
    {!state.loading && state.error && <div className="notice">{state.error}</div>}
    {!state.loading && !state.error && state.records.length === 0 && <div className="empty-state">No {title.toLowerCase()} yet.</div>}
    {!state.loading && state.records.length > 0 && <div className="table-wrap"><table><thead><tr>{columns.map(({ key, label }) => <th key={key}>{label}</th>)}</tr></thead><tbody>{state.records.map((record, index) => <tr key={record._id || record.id || index}>{columns.map(({ key, format }) => <td key={key}>{format ? format(record, index) : String(record[key] ?? '-')}</td>)}</tr>)}</tbody></table></div>}
  </section>
}