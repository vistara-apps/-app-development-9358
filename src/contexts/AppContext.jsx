import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [company, setCompany] = useState({
    name: 'Acme Corp',
    industry: 'Technology',
    size: 'Medium',
    locations: ['New York, NY', 'San Francisco, CA']
  })

  const [filings, setFilings] = useState([
    {
      id: 1,
      type: 'SEC Form 10-K',
      due_date: '2024-03-15',
      status: 'In Progress',
      completion: 75
    },
    {
      id: 2,
      type: 'EPA Environmental Report',
      due_date: '2024-04-30',
      status: 'Not Started',
      completion: 0
    },
    {
      id: 3,
      type: 'State Tax Filing',
      due_date: '2024-03-31',
      status: 'Completed',
      completion: 100
    }
  ])

  const [regulations, setRegulations] = useState([
    {
      id: 1,
      name: 'Sarbanes-Oxley Act',
      agency: 'SEC',
      last_updated: '2024-01-15',
      status: 'Compliant',
      requirements: 'Financial reporting and internal controls'
    },
    {
      id: 2,
      name: 'GDPR',
      agency: 'EU Commission',
      last_updated: '2024-02-01',
      status: 'Action Required',
      requirements: 'Data privacy and protection'
    },
    {
      id: 3,
      name: 'Clean Air Act',
      agency: 'EPA',
      last_updated: '2024-01-30',
      status: 'Monitoring',
      requirements: 'Air quality standards compliance'
    }
  ])

  const [insights, setInsights] = useState([
    {
      id: 1,
      type: 'Risk',
      title: 'GDPR Compliance Gap',
      description: 'Data retention policies need updating to meet current GDPR requirements',
      priority: 'High',
      impact: 'Potential €20M fine'
    },
    {
      id: 2,
      type: 'Opportunity',
      title: 'Tax Credit Available',
      description: 'R&D tax credits available for recent software development projects',
      priority: 'Medium',
      impact: 'Potential $50K savings'
    },
    {
      id: 3,
      type: 'Alert',
      title: 'New EPA Regulation',
      description: 'New emissions standards take effect Q2 2024',
      priority: 'Medium',
      impact: 'Process changes required'
    }
  ])

  const updateCompany = (updates) => {
    setCompany(prev => ({ ...prev, ...updates }))
  }

  const updateFiling = (id, updates) => {
    setFilings(prev => prev.map(filing => 
      filing.id === id ? { ...filing, ...updates } : filing
    ))
  }

  const addFiling = (filing) => {
    setFilings(prev => [...prev, { ...filing, id: Date.now() }])
  }

  const value = {
    company,
    filings,
    regulations,
    insights,
    updateCompany,
    updateFiling,
    addFiling
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}