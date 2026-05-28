import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import Layout from '@/components/Layout'
import Login from '@/pages/Login'
import Customers from '@/pages/Customers'
import Transactions from '@/pages/Transactions'

export default function App() {
  const { user, isLoggedIn, login, logout } = useAuth()

  if (!isLoggedIn) {
    return <Login onLogin={login} />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout onLogout={logout} userName={user?.name ?? ''} />}>
          <Route path="/customers" element={<Customers />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="*" element={<Navigate to="/customers" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
