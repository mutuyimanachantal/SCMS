import { useState, useEffect } from 'react'
import api from '../api'

export default function Report() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/reports/all')
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-10 text-gray-500">Loading...</div>
  if (!data) return <div className="text-center py-10 text-red-500">Failed to load report</div>

  const { suppliers, shipments, deliveries, summary } = data
  const now = new Date().toLocaleString()

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Comprehensive Report</h1>
        <button
          onClick={() => window.print()}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          🖨 Print / PDF
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-blue-600">{summary.totalSuppliers}</p>
            <p className="text-sm text-gray-600">Total Suppliers</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-green-600">{summary.totalShipments}</p>
            <p className="text-sm text-gray-600">Total Shipments</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-purple-600">{summary.totalDeliveries}</p>
            <p className="text-sm text-gray-600">Total Deliveries</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-yellow-600">{summary.totalQuantityDelivered}</p>
            <p className="text-sm text-gray-600">Qty Delivered</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Shipments by Status</h2>
          <table className="w-full">
            <thead><tr className="border-b"><th className="text-left p-2 text-sm">Status</th><th className="text-right p-2 text-sm">Count</th></tr></thead>
            <tbody>
              {summary.shipmentStatuses.map(s => (
                <tr key={s._id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{s._id}</td>
                  <td className="p-2 text-right font-semibold">{s.count}</td>
                </tr>
              ))}
              {summary.shipmentStatuses.length === 0 && <tr><td colSpan={2} className="text-center p-4 text-gray-400">No data</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Deliveries by Status</h2>
          <table className="w-full">
            <thead><tr className="border-b"><th className="text-left p-2 text-sm">Status</th><th className="text-right p-2 text-sm">Count</th></tr></thead>
            <tbody>
              {summary.deliveryStatuses.map(d => (
                <tr key={d._id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{d._id}</td>
                  <td className="p-2 text-right font-semibold">{d.count}</td>
                </tr>
              ))}
              {summary.deliveryStatuses.length === 0 && <tr><td colSpan={2} className="text-center p-4 text-gray-400">No data</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">All Suppliers</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-2 text-sm">Code</th>
                <th className="text-left p-2 text-sm">Name</th>
                <th className="text-left p-2 text-sm">Telephone</th>
                <th className="text-left p-2 text-sm">Email</th>
                <th className="text-left p-2 text-sm">Address</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.length === 0 ? (
                <tr><td colSpan={5} className="text-center p-4 text-gray-400">No suppliers</td></tr>
              ) : suppliers.map(s => (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{s.suppliercode}</td>
                  <td className="p-2">{s.suppliername}</td>
                  <td className="p-2">{s.telephone}</td>
                  <td className="p-2">{s.email}</td>
                  <td className="p-2 text-sm">{s.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">All Shipments</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-2 text-sm">Shipment #</th>
                <th className="text-left p-2 text-sm">Date</th>
                <th className="text-left p-2 text-sm">Status</th>
                <th className="text-left p-2 text-sm">Destination</th>
              </tr>
            </thead>
            <tbody>
              {shipments.length === 0 ? (
                <tr><td colSpan={4} className="text-center p-4 text-gray-400">No shipments</td></tr>
              ) : shipments.map(s => (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{s.shipmentnumber}</td>
                  <td className="p-2">{new Date(s.shipmentdate).toLocaleDateString()}</td>
                  <td className="p-2"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-100 text-blue-800">{s.shipmentstatus}</span></td>
                  <td className="p-2">{s.destination}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">All Deliveries</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-2 text-sm">Delivery Code</th>
                <th className="text-left p-2 text-sm">Date</th>
                <th className="text-left p-2 text-sm">Quantity</th>
                <th className="text-left p-2 text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.length === 0 ? (
                <tr><td colSpan={4} className="text-center p-4 text-gray-400">No deliveries</td></tr>
              ) : deliveries.map(d => (
                <tr key={d._id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{d.deliverycode}</td>
                  <td className="p-2">{new Date(d.deliverydate).toLocaleDateString()}</td>
                  <td className="p-2">{d.quantitydelivered}</td>
                  <td className="p-2"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-green-100 text-green-800">{d.deliverystatus}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center text-gray-400 text-sm">
        Report generated: {now}
      </div>
    </div>
  )
}
