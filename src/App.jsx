import React, { useState } from 'react'
import WeatherSearch from './components/WeatherSearch'
import WeatherCard from './components/WeatherCard'

export default function App() {
  const [weather, setWeather] = useState(null)

  return (
    <div className="app-container">
      <h1>Weather Info Dashboard</h1>
      <WeatherSearch onSuccess={setWeather} />
      {weather && <WeatherCard data={weather} />}
    </div>
  )
}
