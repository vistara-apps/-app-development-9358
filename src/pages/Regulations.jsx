import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { aiService } from '../services/aiService'
import { Search, Filter, AlertCircle, CheckCircle, Eye } from 'lucide-react'
import StatusBadge from '../components/StatusBadge'

export default function Regulations() {
  const { regulations } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [analysis, setAnalysis] = useState({})
  const [loading, setLoading] = useState({})

  const filteredRegulations = regulations.filter(reg => {
    const matchesSearch = reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.agency.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || reg.status === selectedFilter
    return matchesSearch && matchesFilter
  })

  const handleAnalyzeRegulation = async (regulation) => {
    setLoading(prev => ({ ...prev, [regulation.id]: true }))
    try {
      const result = await aiService.analyzeRegulation(regulation)
      setAnalysis(prev => ({ ...prev, [regulation.id]: result }))
    } catch (error) {
      console.error('Failed to analyze regulation:', error)
    }
    setLoading(prev => ({ ...prev, [regulation.id]: false }))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Regulation Monitoring</h1>
        <p className="mt-2 text-gray-600">Track and monitor regulatory changes that affect your business</p>
      </div>

      {/* Search and Filter */}
      <div className="card p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search regulations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">All Status</option>
              <option value="Compliant">Compliant</option>
              <option value="Action Required">Action Required</option>
              <option value="Monitoring">Monitoring</option>
            </select>
          </div>
        </div>
      </div>

      {/* Regulations List */}
      <div className="grid gap-6">
        {filteredRegulations.map((regulation) => (
          <div key={regulation.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{regulation.name}</h3>
                  <StatusBadge status={regulation.status} />
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Agency:</span> {regulation.agency}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Last Updated:</span> {regulation.last_updated}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Requirements:</span> {regulation.requirements}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                {regulation.status === 'Action Required' && (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                )}
                {regulation.status === 'Compliant' && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
                
                <button
                  onClick={() => handleAnalyzeRegulation(regulation)}
                  disabled={loading[regulation.id]}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Eye className="h-4 w-4" />
                  <span>{loading[regulation.id] ? 'Analyzing...' : 'Analyze'}</span>
                </button>
              </div>
            </div>

            {/* AI Analysis */}
            {analysis[regulation.id] && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">AI Analysis & Recommendations</h4>
                <p className="text-sm text-blue-800">{analysis[regulation.id]}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredRegulations.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">No regulations found</h3>
          <p className="mt-2 text-gray-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  )
}