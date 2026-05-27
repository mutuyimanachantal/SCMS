import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import api from '../api'
import Modal from '../components/Modal'

const emptyForm = { suppliercode: '', suppliername: '', telephone: '', address: '', email: '' }

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => { fetchSuppliers() }, [])

  const fetchSuppliers = async () => {
    try {
      const res = await api.get('/suppliers')
      setSuppliers(res.data)
    } catch { toast.error('Failed to load suppliers') }
    finally { setLoading(false) }
  }

  const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true) }
  const openEdit = (s) => { setEditing(s._id); setForm(s); setModalOpen(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/suppliers/${editing}`, form)
        toast.success('Supplier updated')
      } else {
        await api.post('/suppliers', form)
        toast.success('Supplier created')
      }
      setModalOpen(false)
      fetchSuppliers()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return
    try {
      await api.delete(`/suppliers/${id}`)
      toast.success('Supplier deleted')
      fetchSuppliers()
    } catch { toast.error('Delete failed') }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  if (loading) return <div className="text-center py-10 text-gray-500">Loading...</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Suppliers</h1>
        <button onClick={openCreate} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
          + Add Supplier
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Code</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Name</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Telephone</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Email</th>
              <th className="text-left p-3 text-sm font-semibold text-gray-600">Address</th>
              <th className="text-center p-3 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.length === 0 ? (
              <tr><td colSpan={6} className="text-center p-6 text-gray-400">No suppliers found</td></tr>
            ) : suppliers.map(s => (
              <tr key={s._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{s.suppliercode}</td>
                <td className="p-3 font-medium">{s.suppliername}</td>
                <td className="p-3">{s.telephone}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3 text-sm text-gray-500">{s.address}</td>
                <td className="p-3 text-center">
                  <button onClick={() => openEdit(s)} className="text-blue-500 hover:text-blue-700 mr-3">Edit</button>
                  <button onClick={() => handleDelete(s._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Supplier' : 'Add Supplier'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="suppliercode" placeholder="Supplier Code" value={form.suppliercode} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <input name="suppliername" placeholder="Supplier Name" value={form.suppliername} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <input name="telephone" placeholder="Telephone" value={form.telephone} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required
            className="w-full p-2 border rounded" />
          <textarea name="address" placeholder="Address" value={form.address} onChange={handleChange} required
            className="w-full p-2 border rounded" rows="2"></textarea>
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
            {editing ? 'Update' : 'Create'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
