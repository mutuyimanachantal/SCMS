import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import api from '../api'
import Modal from '../components/Modal'

const statuses = ['Pending', 'In Transit', 'Delivered', 'Cancelled']
const emptyForm = { shipmentnumber: '', shipmentdate: '', shipmentstatus: 'Pending', destination: '' }

export default function Shipments() {
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => { fetchShipments() }, [])

  const fetchShipments = async () => {
    try {
      const res = await api.get('/shipments')
      setShipments(res.data)
    } catch { toast.error('Failed to load shipments') }
    finally { setLoading(false) }
  }

  const openCreate = () => { setEditing(null); setForm({ ...emptyForm, shipmentdate: new Date().toISOString().split('T')[0] }); setModalOpen(true) }
  const openEdit = (s) => { setEditing(s._id); setForm({ ...s, shipmentdate: s.shipmentdate?.split('T')[0] }); setModalOpen(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/shipments/${editing}`, form)
        toast.success('Shipment updated')
      } else {
        await api.post('/shipments', form)
        toast.success('Shipment created')
      }
      setModalOpen(false)
      fetchShipments()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return
    try {
      await api.delete(`/shipments/${id}`)
      toast.success('Shipment deleted')
      fetchShipments()
    } catch { toast.error('Delete failed') }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const statusBadge = (status) => {
    const colors = { 'Pending': 'bg-yellow-100 text-yellow-800', 'In Transit': 'bg-blue-100 text-blue-800', 'Delivered': 'bg-green-100 text-green-800', 'Cancelled': 'bg-red-100 text-red-800' }
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status] || ''}`}>{status}</span>
  }

  if (loading) return <div className="text-center py-10 text-gray-500">Loading...</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Shipments</h1>
        <button onClick={openCreate} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
          + Add Shipment
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Shipment #</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Date</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Status</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Destination</th>
              <th className="text-center p-3 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shipments.length === 0 ? (
              <tr><td colSpan={5} className="text-center p-6 text-gray-400">No shipments found</td></tr>
            ) : shipments.map(s => (
              <tr key={s._id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{s.shipmentnumber}</td>
                <td className="p-3">{new Date(s.shipmentdate).toLocaleDateString()}</td>
                <td className="p-3">{statusBadge(s.shipmentstatus)}</td>
                <td className="p-3">{s.destination}</td>
                <td className="p-3 text-center">
                  <button onClick={() => openEdit(s)} className="text-blue-500 hover:text-blue-700 mr-3">Edit</button>
                  <button onClick={() => handleDelete(s._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Shipment' : 'Add Shipment'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="shipmentnumber" placeholder="Shipment Number" value={form.shipmentnumber} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <input name="shipmentdate" type="date" value={form.shipmentdate} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <select name="shipmentstatus" value={form.shipmentstatus} onChange={handleChange} required
            className="w-full p-2 border rounded">
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input name="destination" placeholder="Destination" value={form.destination} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
            {editing ? 'Update' : 'Create'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
