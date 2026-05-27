import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Suppliers from './pages/Suppliers'
import Shipments from './pages/Shipments'
import Deliveries from './pages/Deliveries'
import Report from './pages/Report'

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/shipments" element={<Shipments />} />
            <Route path="/deliveries" element={<Deliveries />} />
            <Route path="/report" element={<Report />} />
          </Routes>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </BrowserRouter>
  )
}

export default App
