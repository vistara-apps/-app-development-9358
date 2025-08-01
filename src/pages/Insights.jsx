import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { aiService } from '../services/aiService'
import { 
  Brain, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign,
  Calendar,
  RefreshCw
} from 'lucide-react'
import StatusBadge from '../components/StatusBadge'

export default function Insights() {
  const { company, filings, regulations, insights } = useApp()
  const [generatedInsight, setGeneratedInsight] = useState(null)
  const [loading, setLoading] = useState(false)

  const generateNewInsight = async () => {
    setLoading(true)
    try {
      const insight = await aiService.generateComplianceInsight(company, filings, regulations)
      setGeneratedInsight(insight)
    } catch (error) {
      console.error('Failed to generate insight:', error)
    }
    setLoading(false)
  }

  const getInsightIcon = (type) => {
    switch (type) {
      case 'Risk':
        return AlertTriangle
      case 'Opportunity':
        return DollarSign
      case 'Alert':
        return Calendar
      default:
        return TrendingUp
    }
  }

  const getInsightColor = (type) => {
    switch (type) {
      case 'Risk':
        return 'text-red-600'
      case 'Opportunity':
        return 'text-green-600'
      case 'Alert':
        return 'text-yellow-600'
      default:
        return 'text-blue-600'
    }
  }

  const getInsightBg = (type) => {
    switch (type) {
      case 'Risk':
        return 'bg-red-50'
      case 'Opportunity':
        return 'bg-green-50'
      case 'Alert':
        return 'bg-yellow-50'
      default:
        return 'bg-blue-50'
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compliance Insights</h1>
          <p className="mt-2 text-gray-600">AI-powered analysis and recommendations for your compliance strategy</p>
        </div>

        <button
          onClick={generateNewInsight}
          disabled={loading}
          className="btn-primary flex items-center space-x-2"
        >
          <Brain className="h-4 w-4" />
          <span>{loading ? 'Generating...' : 'Generate New Insight'}</span>
        </button>
      </div>

      {/* AI Generated Insights */}
      {generatedInsight && (
        <div className="card p-6 border-l-4 border-primary-500">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <Brain className="h-6 w-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">AI-Generated Insight</h3>
                <StatusBadge status={generatedInsight.risk_level} />
              </div>
              <p className="text-gray-700 mb-3">{generatedInsight.insight}</p>
              <p className="text-xs text-gray-500">
                Generated on {new Date(generatedInsight.generated_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Historical Insights */}
      <div className="grid gap-6">
        {insights.map((insight) => {
          const Icon = getInsightIcon(insight.type)
          const iconColor = getInsightColor(insight.type)
          const bgColor = getInsightBg(insight.type)

          return (
            <div key={insight.id} className="card p-6">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${bgColor}`}>
                  <Icon className={`h-6 w-6 ${iconColor}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                    <div className="flex items-center space-x-2">
                      <StatusBadge status={insight.priority} />
                      <span className="text-xs text-gray-500 uppercase tracking-wider">
                        {insight.type}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{insight.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <DollarSign className="h-4 w-4" />
                      <span>Impact: {insight.impact}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="btn-primary">
                        Take Action
                      </button>
                      <button className="btn-secondary">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Insights Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900">Risk Analysis</h3>
          <p className="text-3xl font-bold text-red-600 my-2">
            {insights.filter(i => i.type === 'Risk').length}
          </p>
          <p className="text-sm text-gray-600">Active risks identified</p>
        </div>

        <div className="card p-6 text-center">
          <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900">Opportunities</h3>
          <p className="text-3xl font-bold text-green-600 my-2">
            {insights.filter(i => i.type === 'Opportunity').length}
          </p>
          <p className="text-sm text-gray-600">Cost-saving opportunities</p>
        </div>

        <div className="card p-6 text-center">
          <Calendar className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900">Alerts</h3>
          <p className="text-3xl font-bold text-yellow-600 my-2">
            {insights.filter(i => i.type === 'Alert').length}
          </p>
          <p className="text-sm text-gray-600">Regulatory updates</p>
        </div>
      </div>

      {insights.length === 0 && !generatedInsight && (
        <div className="text-center py-12">
          <Brain className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">No insights available</h3>
          <p className="mt-2 text-gray-600">Generate your first AI-powered compliance insight.</p>
          <button
            onClick={generateNewInsight}
            disabled={loading}
            className="mt-4 btn-primary"
          >
            {loading ? 'Generating...' : 'Generate First Insight'}
          </button>
        </div>
      )}
    </div>
  )
}