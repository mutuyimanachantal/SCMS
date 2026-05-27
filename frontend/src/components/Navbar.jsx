import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/suppliers', label: 'Suppliers', icon: '🏭' },
  { path: '/shipments', label: 'Shipments', icon: '🚚' },
  { path: '/deliveries', label: 'Deliveries', icon: '📦' },
  { path: '/report', label: 'Report', icon: '📈' },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🔗</span>
            <span className="font-bold text-xl">SCMS</span>
          </Link>
          <div className="flex space-x-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-blue-900 text-white'
                    : 'text-blue-200 hover:bg-blue-700 hover:text-white'
                }`}
              >
                <span className="mr-1">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
