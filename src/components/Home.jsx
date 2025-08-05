import React from 'react'

const Home = ({ onSelect }) => {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">Welcome to Multi-App Hub</h1>
        <p className="home-subtitle">Choose an application to explore</p>
        
        <div className="app-options">
          <button 
            className="app-option food"
            onClick={() => onSelect('food')}
          >
            <div className="app-icon">🍽️</div>
            <div>
              <h3>Food Recipe</h3>
              <p>Discover delicious recipes from around the world</p>
            </div>
          </button>
          
          <button 
            className="app-option movies"
            onClick={() => onSelect('movies')}
          >
            <div className="app-icon">🎬</div>
            <div>
              <h3>Movie Zone</h3>
              <p>Browse and explore your favorite movies</p>
            </div>
          </button>
          
          <button 
            className="app-option pictures"
            onClick={() => onSelect('pictures')}
          >
            <div className="app-icon">📸</div>
            <div>
              <h3>Picture Gallery</h3>
              <p>Search and view beautiful images</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home 