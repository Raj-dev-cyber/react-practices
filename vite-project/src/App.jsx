import React from 'react'
import Card from './components/cards'

const App = () => {
  return (
    <div className="cards-container">
      <Card user = "Raj" age = {18}/>
      <Card user = "Rohit" />
      
    </div>
  )
}

export default App
