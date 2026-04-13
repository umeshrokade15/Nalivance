import React from 'react'
import './portfolio.css'
import PortfolioCard from './portfolioCard'

const portfolio = () => {
  return (
    <div className='portfolio-element'>
        <span className='section-title'>PORTFOLIO</span>
        <div>
        <h1>Real Solution. Proven Scale</h1>  
        </div>
        <p>A showcase of digital architectures we've brought to life—where precision meets aesthetic perfection.</p>
      <div className="portfolio-cards">
        <PortfolioCard title="Autopilot" 
        subtitle="Marketing Automation" 
        description="A sleek and interactive platform that allows businesses to automate customer journeys using visual flowcharts." 
        link="https://autopilot.io/"/>
        <PortfolioCard title="FE Group" 
        subtitle="Corporate / Industrial" 
        description="Global industrial solutions provider site built with multilingual support, animation-driven UI, and structured service depth." 
        link="https://fe.group/"/>
        <PortfolioCard title="Midwam" 
        subtitle="Creative Tech / Events" 
        description="Combining immersive visuals with a clean interface to present exhibitions, VR, AR, and live experience excellence." 
        link="https://www.midwam.com/en/about"/>
        <PortfolioCard title="Spray (Bluestar)" 
        subtitle="Product Showcase / Startup" 
        description="Modern single-page app presenting an AI-powered spray product using slick transitions and 3D mockups." 
        link="https://spray-bluestar.vercel.app/"/>
        <PortfolioCard title="Davis Grill" 
        subtitle="Food & Beverage" 
        description="Bringing restaurant e-commerce to life with online food ordering, menu exploration, and delivery integration." 
        link="https://autopilot.io/"/>
        <PortfolioCard title="Chatly - AI Chatbot" 
        subtitle="Productivity / AI" 
        description="A highly engaging AI chatbot that mimics human-like conversations using advanced natural language processing." 
        link="https://autopilot.io/"/>
        <PortfolioCard title="Vyro AI" 
        subtitle="Art / Photo Editing" 
        description="Using machine learning and neural style transfer to convert photos into stunning AI-generated artwork." 
        link="https://autopilot.io/"/>
        <PortfolioCard title="Vrikshaveda" 
        subtitle="Ayurvedic / Organic" 
        description="Organic skincare and health brand selling natural products via Shopify, featuring advanced product bundling." 
        link="https://autopilot.io/"/>
      </div>
    </div>
  )
}

export default portfolio
