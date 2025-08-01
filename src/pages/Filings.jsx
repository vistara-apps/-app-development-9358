import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { aiService } from '../services/aiService'
import { 
  Plus, 
  FileText, 
  Calendar, 
  Clock,
  CheckCircle,
  Download,
  Bot
} from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import ProgressBar from '../components/ProgressBar'
import { format } from 'date-fns'

export default function Filings() {
  const { filings, company, addFiling, updateFiling } = useApp()
  const [showNewFilingForm, setShowNewFilingForm] = useState(false)
  const [autoFillData, setAutoFillData] = useState({})
  const [loading, setLoading] = useState({})

  const handleAutoFill = async (filing) => {
    setLoading(prev => ({ ...prev, [filing.id]: true }))
    try {
      const result = await aiService.autoFillForm(filing.type, company)
      setAutoFillData(prev => ({ ...prev, [filing.id]: result }))
    } catch (error) {
      console.error('Failed to auto-fill form:', error)
    }
    setLoading(prev => ({ ...prev, [filing.id]: false }))
  }

  const NewFilingForm = () => {
    const [formData, setFormData] = useState({
      type: '',
      due_date: '',
      status: 'Not Started'
    })

    const handleSubmit = (e) => {
      e.preventDefault()
      addFiling({
        ...formData,
        completion: 0,
        data: {}
      })
      setFormData({ type: '', due_date: '', status: 'Not Started' })
      setShowNewFilingForm(false)
    }

    return (
      <div className="card p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Filing</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filing Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Select filing type</option>
              <option value="SEC Form 10-K">SEC Form 10-K</option>
              <option value="SEC Form 10-Q">SEC Form 10-Q</option>
              <option value="EPA Environmental Report">EPA Environmental Report</option>
              <option value="State Tax Filing">State Tax Filing</option>
              <option value="Annual Report">Annual Report</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <input
              type="date"
              value={formData.due_date}
              onChange={(e) => setFormData(prev => ({ ...prev, due_date: e.target.value }))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div className="flex space-x-3">
            <button type="submit" className="btn-primary">
              Create Filing
            </button>
            <button
              type="button"
              onClick={() => setShowNewFilingForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Regulatory Filings</h1>
          <p className="mt-2 text-gray-600">Manage and track all regulatory filing requirements</p>
        </div>
        
        <button
          onClick={() => setShowNewFilingForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Filing</span>
        </button>
      </div>

      {/* New Filing Form */}
      {showNewFilingForm && <NewFilingForm />}

      {/* Filings Grid */}
      <div className="grid gap-6">
        {filings.map((filing) => (
          <div key={filing.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <FileText className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{filing.type}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {format(new Date(filing.due_date), 'MMM dd, yyyy')}</span>
                    </div>
                    <StatusBadge status={filing.status} />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleAutoFill(filing)}
                  disabled={loading[filing.id]}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Bot className="h-4 w-4" />
                  <span>{loading[filing.id] ? 'Processing...' : 'Auto-Fill'}</span>
                </button>
                
                <button className="btn-secondary flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm text-gray-600">{filing.completion}%</span>
              </div>
              <ProgressBar progress={filing.completion} />
            </div>

            {/* Auto-filled Data */}
            {autoFillData[filing.id] && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-medium text-green-900 mb-2 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  AI Auto-filled Form Data
                </h4>
                <div className="text-sm text-green-800">
                  {autoFillData[filing.id].error ? (
                    <p>{autoFillData[filing.id].error}</p>
                  ) : (
                    <pre className="whitespace-pre-wrap">
                      {JSON.stringify(autoFillData[filing.id], null, 2)}
                    </pre>
                  )}
                </div>
                
                <div className="mt-3 flex space-x-2">
                  <button
                    onClick={() => updateFiling(filing.id, { 
                      completion: Math.min(filing.completion + 50, 100),
                      status: filing.completion + 50 >= 100 ? 'Completed' : 'In Progress'
                    })}
                    className="btn-primary"
                  >
                    Apply Auto-fill
                  </button>
                  <button
                    onClick={() => setAutoFillData(prev => {
                      const newData = { ...prev }
                      delete newData[filing.id]
                      return newData
                    })}
                    className="btn-secondary"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Filing Actions */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>
                  {new Date(filing.due_date) > new Date() 
                    ? `${Math.ceil((new Date(filing.due_date) - new Date()) / (1000 * 60 * 60 * 24))} days remaining`
                    : 'Overdue'
                  }
                </span>
              </div>

              {filing.status !== 'Completed' && (
                <button
                  onClick={() => updateFiling(filing.id, {
                    completion: 100,
                    status: 'Completed'
                  })}
                  className="btn-primary flex items-center space-x-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark Complete</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filings.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">No filings yet</h3>
          <p className="mt-2 text-gray-600">Create your first regulatory filing to get started.</p>
          <button
            onClick={() => setShowNewFilingForm(true)}
            className="mt-4 btn-primary"
          >
            Create First Filing
          </button>
        </div>
      )}
    </div>
  )
}