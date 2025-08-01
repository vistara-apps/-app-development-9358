import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Link } from 'react-router-dom'
import { 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  FileText,
  Shield
} from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import ProgressBar from '../components/ProgressBar'

export default function Dashboard() {
  const { company, filings, regulations, insights } = useApp()

  const upcomingFilings = filings.filter(f => f.status !== 'Completed').slice(0, 3)
  const criticalRegulations = regulations.filter(r => r.status === 'Action Required')
  const highPriorityInsights = insights.filter(i => i.priority === 'High')

  const stats = [
    {
      name: 'Active Filings',
      value: filings.filter(f => f.status !== 'Completed').length,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      name: 'Monitored Regulations',
      value: regulations.length,
      icon: Shield,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      name: 'Compliance Score',
      value: '87%',
      icon: CheckCircle,
      color: 'text-primary-600',
      bg: 'bg-primary-50'
    },
    {
      name: 'Critical Alerts',
      value: criticalRegulations.length,
      icon: AlertCircle,
      color: 'text-red-600',
      bg: 'bg-red-50'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Compliance Dashboard</h1>
        <p className="mt-2 text-gray-600">Overview of {company.name}'s regulatory compliance status</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center">
              <div className={`${stat.bg} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Filings */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Filings</h2>
            <Link to="/filings" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {upcomingFilings.map((filing) => (
              <div key={filing.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{filing.type}</h3>
                  <StatusBadge status={filing.status} />
                </div>
                <p className="text-sm text-gray-600 mb-2">Due: {filing.due_date}</p>
                <ProgressBar progress={filing.completion} />
                <p className="text-xs text-gray-500 mt-1">{filing.completion}% complete</p>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Critical Alerts</h2>
            <Link to="/insights" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {criticalRegulations.map((reg) => (
              <div key={reg.id} className="border-l-4 border-red-400 bg-red-50 p-4 rounded">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{reg.name}</h3>
                  <StatusBadge status={reg.status} />
                </div>
                <p className="text-sm text-gray-600">{reg.agency}</p>
                <p className="text-xs text-gray-500 mt-1">Updated: {reg.last_updated}</p>
              </div>
            ))}
            
            {highPriorityInsights.map((insight) => (
              <div key={insight.id} className="border-l-4 border-orange-400 bg-orange-50 p-4 rounded">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{insight.title}</h3>
                  <StatusBadge status={insight.priority} />
                </div>
                <p className="text-sm text-gray-600">{insight.description}</p>
                <p className="text-xs text-gray-500 mt-1">{insight.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/filings" className="btn-primary text-center">
            <FileText className="h-5 w-5 mx-auto mb-2" />
            Create New Filing
          </Link>
          <Link to="/regulations" className="btn-secondary text-center">
            <Shield className="h-5 w-5 mx-auto mb-2" />
            Monitor Regulations
          </Link>
          <Link to="/insights" className="btn-secondary text-center">
            <TrendingUp className="h-5 w-5 mx-auto mb-2" />
            Generate Insights
          </Link>
        </div>
      </div>
    </div>
  )
}