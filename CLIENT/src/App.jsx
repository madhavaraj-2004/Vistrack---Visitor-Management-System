"use client"

import { useState } from "react"
import VisitorForm from "./components/VisitorForm"
import AdminPanel from "./components/AdminPanel"
import "./styles/App.css"

function App() {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Digital Visitor Register System</h1>
        <p>Vistrack</p>
      </header>
      <main className="main-content">
        <div className="page-topbar">
          {activeTab !== "home" ? (
            <button className="back-button" onClick={() => setActiveTab("home")}>
              ← Back
            </button>
          ) : (
            <div />
          )}
          <div className="page-title">{activeTab === "home" ? "Home" : activeTab === "visitor" ? "Visitor" : "Admin"}</div>
        </div>
        {activeTab === "home" && (
          <div className="home-grid">
            <div className="home-card">
              <h3>Visitor</h3>
              <p>Click to register as a visitor or view visitor form.</p>
              <button className="home-button" onClick={() => setActiveTab("visitor")}>Go to Visitor</button>
            </div>

            <div className="home-card">
              <h3>Admin</h3>
              <p>Click to sign in and manage visitor records.</p>
              <button className="home-button ghost" onClick={() => setActiveTab("admin")}>Go to Admin</button>
            </div>
          </div>
        )}

        {activeTab === "visitor" && <VisitorForm />}
        {activeTab === "admin" && <AdminPanel />}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Digital Visitor Register System - Developed By Madhavaraj Palanivel</p>
      </footer>
    </div>
  )
}

export default App
