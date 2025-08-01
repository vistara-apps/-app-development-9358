import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Regulations from './pages/Regulations'
import Filings from './pages/Filings'
import Insights from './pages/Insights'
import Company from './pages/Company'
import Onboarding from './pages/Onboarding'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          
          <main className="flex-1 lg:pl-64">
            <div className="p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/regulations" element={<Regulations />} />
                <Route path="/filings" element={<Filings />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/company" element={<Company />} />
                <Route path="/onboarding" element={<Onboarding />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  )
}

export default App