import { Outlet } from 'react-router-dom'
import Navbar from '@/components/navbar'
import Sidebar from '@/components/Dashboard/Sidebar'
import Footer from '../components/Footer'

const Layout = () => {
  return (
    <>
    <div className="flex min-h-screen bg-gray-50 relative">
      <Sidebar />
      <div>
        <div className="flex-1 ml-20 md:ml-60 transition-all duration-300 p-6 relative">
          <Navbar className="shadow-none" />
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
      <Footer />
    </>
  )
}

export default Layout
