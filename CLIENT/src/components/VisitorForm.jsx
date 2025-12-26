"use client"

import { useState } from "react"
import "../styles/VisitorForm.css"

const API_URL = "http://localhost:5000/api"

function VisitorForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    purpose: "",
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: "", text: "" })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const getCurrentDate = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  const getCurrentTime = () => {
    const now = new Date()
    const hours = String(now.getHours()).padStart(2, "0")
    const minutes = String(now.getMinutes()).padStart(2, "0")
    return `${hours}:${minutes}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage({ type: "", text: "" })

    // Validate mobile number
    if (formData.mobile.length !== 10 || !/^[0-9]+$/.test(formData.mobile)) {
      setMessage({ type: "error", text: "Please enter a valid 10-digit mobile number" })
      setLoading(false)
      return
    }

    const visitorData = {
      ...formData,
      date: getCurrentDate(),
      time: getCurrentTime(),
    }

    try {
      const response = await fetch(`${API_URL}/visitors`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(visitorData),
      })

      const data = await response.json()

      if (data.success) {
        setMessage({ type: "success", text: "Visitor registered successfully!" })
        setFormData({ name: "", mobile: "", purpose: "" })
      } else {
        setMessage({ type: "error", text: data.message || "Failed to register visitor" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Server error. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="visitor-form-container">
      <h2>Visitor Entry Form</h2>
      <p className="form-description">Please fill in your details to register your visit</p>

      {message.text && <div className={`message ${message.type}`}>{message.text}</div>}

      <form onSubmit={handleSubmit} className="visitor-form">
        <div className="form-group">
          <label htmlFor="name">Visitor Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mobile">Mobile Number *</label>
          <input
            type="tel"
            id="mobile"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Enter 10-digit mobile number"
            maxLength="10"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="purpose">Purpose of Visit *</label>
          <textarea
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            placeholder="Enter purpose of your visit"
            rows="4"
            required
          />
        </div>

        <div className="form-info">
          <p>
            <strong>Date:</strong> {getCurrentDate()}
          </p>
          <p>
            <strong>Time:</strong> {getCurrentTime()}
          </p>
        </div>

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? "Submitting..." : "Submit Entry"}
        </button>
      </form>
    </div>
  )
}

export default VisitorForm
