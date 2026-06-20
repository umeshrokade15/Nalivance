import React from 'react'
import "./portfolioCard.css"

const portfolioCard = ({ title, subtitle, description, link }) => {
  return (
    <div className='portfoliocard-element'>
      <h3 id="card-title">{title}</h3>
      <span id="card-subtitle">{subtitle}</span>
      <p>{description}</p>
      <a href={link} target="_blank">Explore</a>
    </div>
  )
}

export default portfolioCard
