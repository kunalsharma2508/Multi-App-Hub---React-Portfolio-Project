import React, { useState } from 'react'
import Home from './components/Home'
import FoodRecipe from './components/FoodRecipe'
import MovieZone from './components/MovieZone'
import PixabayClone from './components/PixabayClone'

const App = () => {
  const [currentApp, setCurrentApp] = useState('home')

  const handleAppSelection = (app) => {
    setCurrentApp(app)
  }

  const handleBackToHome = () => {
    setCurrentApp('home')
  }

  const renderCurrentApp = () => {
    switch (currentApp) {
      case 'food':
        return <FoodRecipe onBack={handleBackToHome} />
      case 'movies':
        return <MovieZone onBack={handleBackToHome} />
      case 'pictures':
        return <PixabayClone onBack={handleBackToHome} />
      default:
        return <Home onSelect={handleAppSelection} />
    }
  }

  return (
    <div className="App">
      {renderCurrentApp()}
    </div>
  )
}

export default App 