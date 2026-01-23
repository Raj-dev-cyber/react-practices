import React from 'react'

const card = (proms) => {
  return (
    <div className="job-card">

    
    <div className="top-row">
      <div className="logo">
        <span>{proms.company[0].toLowerCase()}</span>
      </div>

      <button className="save-btn">
        <span>Save</span>
        <svg className="bookmark" viewBox="0 0 24 24" fill="none">
          <path d="M6 4h12v16l-6-4-6 4V4z" stroke="currentColor" stroke-width="1.6" />
        </svg>
      </button>
    </div>

    <div className="company-row">
      <span className="company">{proms.company}</span>
      <span className="dot">•</span>
      <span className="time">{proms.posted}</span>
    </div>

    
    <h2 className="title">{proms.title}</h2>

    
    <div className="tags">
      <span className="tag">{proms.type}</span>
      <span className="tag">{proms.level}</span>
    </div>

    <div className="divider"></div>

    
    <div className="bottom-row">
      <div className="salary">
        <div className="price">{proms.salary}</div>
        <div className="location">{proms.location}</div>
      </div>

      <button className="apply-btn">Apply now</button>
    </div>

  </div>
  )
}

export default card
