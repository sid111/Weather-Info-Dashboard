import React from 'react'

export default function WeatherCard({ data }) {
  if (!data || !data.main) return null

  const { main, weather, wind, sys, name } = data
  const condition = weather && weather[0] ? weather[0].description : 'Unknown'

  return (
    <div className="weather-card">
      <h2>{name}{sys && sys.country ? `, ${sys.country}` : ''}</h2>
      <div className="row">
        <div>Temperature: <strong>{Math.round(main.temp)}°C</strong></div>
        <div>Feels like: {Math.round(main.feels_like)}°C</div>
      </div>
      <div className="row">
        <div>Humidity: {main.humidity}%</div>
        <div>Pressure: {main.pressure} hPa</div>
      </div>
      <div className="row">Condition: {condition}</div>
      <div className="row">Wind: {wind ? `${wind.speed} m/s` : 'N/A'}</div>
    </div>
  )
}
