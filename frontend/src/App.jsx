import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import UserListing from './components/UserListing'
import Login from './components/Login'
import SignUp from './components/SignUp'
import useLoginStore from './store/loginStore'
import './App.css'

function App() {
  const { initializeAuth, isAuthenticated } = useLoginStore();

  useEffect(() => {
    // Initialize auth state from localStorage on app load
    initializeAuth();
  }, [initializeAuth]);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/login" 
            element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} 
          />
          <Route 
            path="/signup" 
            element={isAuthenticated ? <Navigate to="/" replace /> : <SignUp />} 
          />
          <Route 
            path="/" 
            element={isAuthenticated ? <UserListing /> : <Navigate to="/login" replace />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
