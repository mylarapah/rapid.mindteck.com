import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../shared/components/Navbar'
import Loader from '../shared/components/Loader'
import Footer from '../shared/components/Footer'

function LandingLayout() {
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

export default LandingLayout
