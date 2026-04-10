import React from 'react'
import "./portfolioCard.css"

const portfolioCard = (props) => {
  return (
    <div className='portfoliocard-element'>
      <h3 id="card-title">{props.title}</h3>
      <span id="card-subtitle">{props.subtitle}</span>
      <p>{props.description}</p>
      <a href={props.link} target="_blank">Explore</a>
    </div>
  )
}

export default portfolioCard
