

import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { ProductProvider } from './contexts/ProductContext'
import { PrivateRoute } from './components/PrivateRoute'
import { AuthProvider } from './hooks/Auth'


function App() {


  return (
 
 <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element ={  
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />
            <Route path="*" element={<Login />} />
          </Routes>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
   
  )
}

export default App
