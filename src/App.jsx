import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import ProtectedRoute from './components/ProtectedRoute'
import CartDrawer from './components/CartDrawer'
import LandingPage from './pages/LandingPage'
import Register from './pages/Register'
import Login from './pages/Login'
import CustomerDashboard from './pages/CustomerDashboard'
import RestaurantDashboard from './pages/RestaurantDashboard'
import Menu from './pages/Menu'
import Checkout from './pages/Checkout'
import OrderStatus from './pages/OrderStatus'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <CartDrawer />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/restaurant/:id" element={<Menu />} />
              <Route 
                path="/checkout" 
                element={
                  <ProtectedRoute allowedRole="customer">
                    <Checkout />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/order-status" 
                element={
                  <ProtectedRoute allowedRole="customer">
                    <OrderStatus />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/customer-dashboard" 
                element={
                  <ProtectedRoute allowedRole="customer">
                    <CustomerDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/restaurant-dashboard" 
                element={
                  <ProtectedRoute allowedRole="restaurant">
                    <RestaurantDashboard />
                  </ProtectedRoute>
                } 
              />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
