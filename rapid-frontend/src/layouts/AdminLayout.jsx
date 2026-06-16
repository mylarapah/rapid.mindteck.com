import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Loader from '../shared/components/Loader'

function AdminLayout() {
  return (
    <div>
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </div>
  )
}

export default AdminLayout
