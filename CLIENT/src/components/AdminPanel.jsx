"use client"

import { useState, useEffect } from "react"
import VisitorList from "./VisitorList"
import "../styles/AdminPanel.css"

const API_URL = "http://localhost:5000/api"

function getToken() {
  return localStorage.getItem("adminToken")
}

function setToken(token) {
  if (token) localStorage.setItem("adminToken", token)
  else localStorage.removeItem("adminToken")
}

function AdminPanel() {
  const [visitors, setVisitors] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterDate, setFilterDate] = useState("")
  const [message, setMessage] = useState({ type: "", text: "" })

  useEffect(() => {
    if (getToken()) fetchAllVisitors()
  }, [])

  const [isAuthenticated, setIsAuthenticated] = useState(!!getToken())
  const [loginUser, setLoginUser] = useState("")
  const [loginPass, setLoginPass] = useState("")

  const fetchAllVisitors = async () => {
    setLoading(true)
    setMessage({ type: "", text: "" })
    try {
      const response = await fetch(`${API_URL}/visitors`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      })
      const data = await response.json()

      if (data.success) {
        setVisitors(data.data)
      } else {
        setMessage({ type: "error", text: "Failed to fetch visitors" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Server error. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchAllVisitors()
      return
    }

    setLoading(true)
    setMessage({ type: "", text: "" })
    try {
      const response = await fetch(`${API_URL}/visitors/search?query=${searchQuery}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      })
      const data = await response.json()

      if (data.success) {
        setVisitors(data.data)
        if (data.count === 0) {
          setMessage({ type: "info", text: "No visitors found" })
        }
      } else {
        setMessage({ type: "error", text: "Search failed" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Server error. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  const handleFilterByDate = async () => {
    if (!filterDate) {
      setMessage({ type: "error", text: "Please select a date" })
      return
    }

    setLoading(true)
    setMessage({ type: "", text: "" })
    try {
      const response = await fetch(`${API_URL}/visitors/filter?date=${filterDate}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      })
      const data = await response.json()

      if (data.success) {
        setVisitors(data.data)
        if (data.count === 0) {
          setMessage({ type: "info", text: "No visitors found for this date" })
        }
      } else {
        setMessage({ type: "error", text: "Filter failed" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Server error. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this visitor entry?")) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/visitors/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      })
      const data = await response.json()

      if (data.success) {
        setMessage({ type: "success", text: "Visitor deleted successfully" })
        fetchAllVisitors()
      } else {
        setMessage({ type: "error", text: "Failed to delete visitor" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Server error. Please try again." })
    }
  }

  const handleReset = () => {
    setSearchQuery("")
    setFilterDate("")
    fetchAllVisitors()
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage({ type: "", text: "" })
    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      })
      const data = await response.json()
      if (data.success && data.token) {
        setToken(data.token)
        setIsAuthenticated(true)
        setLoginPass("")
        fetchAllVisitors()
      } else {
        setMessage({ type: "error", text: data.message || "Login failed" })
      }
    } catch (err) {
      setMessage({ type: "error", text: "Server error. Please try again." })
    }
  }

  const handleLogout = () => {
    setToken(null)
    setIsAuthenticated(false)
    setVisitors([])
  }

  return (
    <div className="admin-panel-container">
      <h2>Admin Panel</h2>
      <p className="panel-description">Manage and view all visitor records</p>

      {!isAuthenticated && (
        <form className="admin-login" onSubmit={handleLogin}>
          <h3>Admin Login</h3>
          <input placeholder="Username" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} />
          <input
            placeholder="Password"
            type="password"
            value={loginPass}
            onChange={(e) => setLoginPass(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      )}

      {isAuthenticated && (
        <div className="admin-actions">
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      )}

      {message.text && <div className={`message ${message.type}`}>{message.text}</div>}

      <div className="controls-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name or mobile number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch} className="search-button">
            Search
          </button>
        </div>

        <div className="filter-box">
          <input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
          <button onClick={handleFilterByDate} className="filter-button">
            Filter by Date
          </button>
        </div>

        <button onClick={handleReset} className="reset-button">
          Reset Filters
        </button>
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <h3>{visitors.length}</h3>
          <p>Total Visitors</p>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <VisitorList visitors={visitors} onDelete={handleDelete} />
      )}
    </div>
  )
}

export default AdminPanel
