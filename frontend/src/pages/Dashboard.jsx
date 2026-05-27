import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import StatCard from '../components/StatCard'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/reports/summary')
      .then(res => setSummary(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-10 text-gray-500">Loading...</div>

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Suppliers" value={summary?.totalSuppliers || 0} icon="🏭" color="blue" />
        <StatCard title="Total Shipments" value={summary?.totalShipments || 0} icon="🚚" color="green" />
        <StatCard title="Total Deliveries" value={summary?.totalDeliveries || 0} icon="📦" color="purple" />
        <StatCard title="Qty Delivered" value={summary?.totalQuantityDelivered || 0} icon="📊" color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Shipment Status</h2>
          {summary?.shipmentStatuses?.length > 0 ? (
            <div className="space-y-3">
              {summary.shipmentStatuses.map(s => (
                <div key={s._id} className="flex items-center">
                  <span className="w-32 text-sm text-gray-600">{s._id}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-blue-500 h-4 rounded-full"
                      style={{ width: `${(s.count / Math.max(...summary.shipmentStatuses.map(x => x.count))) * 100}%` }}
                    ></div>
                  </div>
                  <span className="ml-3 text-sm font-semibold">{s.count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No shipment data</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Delivery Status</h2>
          {summary?.deliveryStatuses?.length > 0 ? (
            <div className="space-y-3">
              {summary.deliveryStatuses.map(d => (
                <div key={d._id} className="flex items-center">
                  <span className="w-32 text-sm text-gray-600">{d._id}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-green-500 h-4 rounded-full"
                      style={{ width: `${(d.count / Math.max(...summary.deliveryStatuses.map(x => x.count))) * 100}%` }}
                    ></div>
                  </div>
                  <span className="ml-3 text-sm font-semibold">{d.count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No delivery data</p>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/suppliers" className="bg-blue-500 text-white rounded-lg p-4 text-center hover:bg-blue-600 transition">
          Manage Suppliers
        </Link>
        <Link to="/shipments" className="bg-green-500 text-white rounded-lg p-4 text-center hover:bg-green-600 transition">
          Manage Shipments
        </Link>
        <Link to="/deliveries" className="bg-purple-500 text-white rounded-lg p-4 text-center hover:bg-purple-600 transition">
          Manage Deliveries
        </Link>
      </div>
    </div>
  )
}
