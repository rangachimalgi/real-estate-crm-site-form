import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    occupation: '',
    location: '',
    timeOfVisit: '',
    projectName: 'Project 1'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    console.log('Input change:', e.target.name, e.target.value)
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const getApiUrl = () => {
    // Check if we're in development (localhost) or production
    const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    
    if (isDevelopment) {
      return 'http://localhost:8000/site-visits'
    } else {
      return 'https://real-estate-crm-backend-yfxi.onrender.com/site-visits'
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const apiUrl = getApiUrl()
      console.log('Submitting to:', apiUrl)
      console.log('Form data:', formData)
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      if (response.ok) {
        const result = await response.json()
        console.log('Success:', result)
        alert('Site visit form submitted successfully!')
        
        // Reset form
        setFormData({
          name: '',
          phoneNumber: '',
          occupation: '',
          location: '',
          timeOfVisit: '',
          projectName: 'Project 1'
        })
      } else {
        const errorData = await response.json()
        console.error('Error:', errorData)
        alert(`Error submitting form: ${errorData.message || 'Something went wrong'}`)
      }
    } catch (error) {
      console.error('Network error:', error)
      alert('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container">
      <div className="form">
        <h1>Site Visit Form</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label>Occupation *</label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label>Time of Visit *</label>
            <input
              type="datetime-local"
              name="timeOfVisit"
              value={formData.timeOfVisit}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label>Project Name *</label>
            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
