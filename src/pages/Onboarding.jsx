import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { CheckCircle, ArrowRight, Building, Industry, Users, MapPin } from 'lucide-react'

export default function Onboarding() {
  const navigate = useNavigate()
  const { updateCompany } = useApp()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    size: '',
    locations: ['']
  })

  const steps = [
    { id: 1, name: 'Company Info', icon: Building },
    { id: 2, name: 'Industry & Size', icon: Industry },
    { id: 3, name: 'Locations', icon: MapPin },
    { id: 4, name: 'Complete', icon: CheckCircle }
  ]

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    updateCompany({
      ...formData,
      locations: formData.locations.filter(loc => loc.trim())
    })
    navigate('/')
  }

  const addLocation = () => {
    setFormData(prev => ({
      ...prev,
      locations: [...prev.locations, '']
    }))
  }

  const updateLocation = (index, value) => {
    setFormData(prev => ({
      ...prev,
      locations: prev.locations.map((loc, i) => i === index ? value : loc)
    }))
  }

  const removeLocation = (index) => {
    if (formData.locations.length > 1) {
      setFormData(prev => ({
        ...prev,
        locations: prev.locations.filter((_, i) => i !== index)
      }))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to ComplianceBot</h1>
          <p className="mt-2 text-gray-600">Let's set up your company profile to get started</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className={`flex items-center space-x-2 ${
                  currentStep >= step.id ? 'text-primary-600' : 'text-gray-400'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep >= step.id ? 'bg-primary-600 text-white' : 'bg-gray-200'
                  }`}>
                    <step.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className={`h-4 w-4 ${
                    currentStep > step.id ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="card p-8">
          {/* Step 1: Company Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Company Information</h2>
                <p className="text-gray-600">Tell us about your company</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter your company name"
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  disabled={!formData.name.trim()}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Industry & Size */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Industry & Company Size</h2>
                <p className="text-gray-600">This helps us customize compliance requirements</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry *
                </label>
                <select
                  value={formData.industry}
                  onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  required
                >
                  <option value="">Select your industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Financial Services">Financial Services</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Retail">Retail</option>
                  <option value="Energy">Energy</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Size *
                </label>
                <select
                  value={formData.size}
                  onChange={(e) => setFormData(prev => ({ ...prev, size: e.target.value }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  required
                >
                  <option value="">Select company size</option>
                  <option value="Small">Small (1-50 employees)</option>
                  <option value="Medium">Medium (51-500 employees)</option>
                  <option value="Large">Large (501+ employees)</option>
                </select>
              </div>

              <div className="flex justify-between">
                <button onClick={handleBack} className="btn-secondary">
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!formData.industry || !formData.size}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Locations */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Business Locations</h2>
                <p className="text-gray-600">Add all locations where your business operates</p>
              </div>

              <div className="space-y-3">
                {formData.locations.map((location, index) => (
                  <div key={index} className="flex space-x-2">
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => updateLocation(index, e.target.value)}
                      className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="City, State/Country"
                    />
                    {formData.locations.length > 1 && (
                      <button
                        onClick={() => removeLocation(index)}
                        className="btn-secondary"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                
                <button onClick={addLocation} className="btn-secondary">
                  Add Another Location
                </button>
              </div>

              <div className="flex justify-between">
                <button onClick={handleBack} className="btn-secondary">
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!formData.locations.some(loc => loc.trim())}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Complete */}
          {currentStep === 4 && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Setup Complete!</h2>
                <p className="text-gray-600">
                  Your company profile has been created. ComplianceBot is now scanning for relevant 
                  regulations and upcoming filing requirements.
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">What happens next?</h3>
                <ul className="text-sm text-blue-800 space-y-1 text-left">
                  <li>• We'll monitor regulations specific to your industry and locations</li>
                  <li>• You'll receive alerts for upcoming filing deadlines</li>
                  <li>• Our AI will help automate form filling and compliance tasks</li>
                  <li>• You'll get personalized insights to improve your compliance</li>
                </ul>
              </div>

              <button onClick={handleComplete} className="btn-primary">
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}