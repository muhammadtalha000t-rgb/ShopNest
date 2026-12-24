import React from 'react'
import { Navigate } from 'react-router-dom'

const AdminRoute = ({ children }) => {
  const currentUser = JSON.parse(
    localStorage.getItem('shopnest-current-user')
  )

  const isAdmin = currentUser?.role === 'admin'

  return isAdmin ? children : <Navigate to="/" replace />
}

export default AdminRoute