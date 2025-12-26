"use client"

function VisitorList({ visitors, onDelete }) {
  if (visitors.length === 0) {
    return (
      <div className="empty-state">
        <p>No visitor records found</p>
      </div>
    )
  }

  return (
    <div className="visitor-list">
      {visitors.map((visitor) => (
        <div key={visitor._id} className="visitor-card">
          <div className="visitor-info">
            <h3>{visitor.name}</h3>
            <p>
              <strong>Mobile:</strong> {visitor.mobile}
            </p>
            <p>
              <strong>Purpose:</strong> {visitor.purpose}
            </p>
            <div className="visitor-datetime">
              <span className="date-badge">{visitor.date}</span>
              <span className="time-badge">{visitor.time}</span>
            </div>
          </div>
          <div className="visitor-actions">
            <button onClick={() => onDelete(visitor._id)} className="delete-button">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default VisitorList
