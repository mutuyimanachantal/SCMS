import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import api from '../api'
import Modal from '../components/Modal'

const statuses = ['Pending', 'Completed', 'Failed', 'Partial']
const emptyForm = { deliverycode: '', deliverydate: '', quantitydelivered: '', deliverystatus: 'Pending' }

export default function Deliveries() {
  const [deliveries, setDeliveries] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => { fetchDeliveries() }, [])

  const fetchDeliveries = async () => {
    try {
      const res = await api.get('/deliveries')
      setDeliveries(res.data)
    } catch { toast.error('Failed to load deliveries') }
    finally { setLoading(false) }
  }

  const openCreate = () => { setEditing(null); setForm({ ...emptyForm, deliverydate: new Date().toISOString().split('T')[0] }); setModalOpen(true) }
  const openEdit = (d) => { setEditing(d._id); setForm({ ...d, deliverydate: d.deliverydate?.split('T')[0] }); setModalOpen(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/deliveries/${editing}`, { ...form, quantitydelivered: Number(form.quantitydelivered) })
        toast.success('Delivery updated')
      } else {
        await api.post('/deliveries', { ...form, quantitydelivered: Number(form.quantitydelivered) })
        toast.success('Delivery created')
      }
      setModalOpen(false)
      fetchDeliveries()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return
    try {
      await api.delete(`/deliveries/${id}`)
      toast.success('Delivery deleted')
      fetchDeliveries()
    } catch { toast.error('Delete failed') }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const statusBadge = (status) => {
    const colors = { 'Pending': 'bg-yellow-100 text-yellow-800', 'Completed': 'bg-green-100 text-green-800', 'Failed': 'bg-red-100 text-red-800', 'Partial': 'bg-orange-100 text-orange-800' }
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status] || ''}`}>{status}</span>
  }

  if (loading) return <div className="text-center py-10 text-gray-500">Loading...</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Deliveries</h1>
        <button onClick={openCreate} className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition">
          + Add Delivery
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Delivery Code</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Date</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Quantity</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Status</th>
              <th className="text-center p-3 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.length === 0 ? (
              <tr><td colSpan={5} className="text-center p-6 text-gray-400">No deliveries found</td></tr>
            ) : deliveries.map(d => (
              <tr key={d._id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{d.deliverycode}</td>
                <td className="p-3">{new Date(d.deliverydate).toLocaleDateString()}</td>
                <td className="p-3">{d.quantitydelivered}</td>
                <td className="p-3">{statusBadge(d.deliverystatus)}</td>
                <td className="p-3 text-center">
                  <button onClick={() => openEdit(d)} className="text-blue-500 hover:text-blue-700 mr-3">Edit</button>
                  <button onClick={() => handleDelete(d._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Delivery' : 'Add Delivery'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="deliverycode" placeholder="Delivery Code" value={form.deliverycode} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <input name="deliverydate" type="date" value={form.deliverydate} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <input name="quantitydelivered" type="number" placeholder="Quantity Delivered" value={form.quantitydelivered} onChange={handleChange} required min="0"
            className="w-full p-2 border rounded" />
          <select name="deliverystatus" value={form.deliverystatus} onChange={handleChange} required
            className="w-full p-2 border rounded">
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button type="submit" className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition">
            {editing ? 'Update' : 'Create'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
