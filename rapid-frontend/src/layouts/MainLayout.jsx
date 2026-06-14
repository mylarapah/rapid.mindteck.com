import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../shared/components/Navbar'
import Footer from '../shared/components/Footer'
import Loader from '../shared/components/Loader'

function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default MainLayout
