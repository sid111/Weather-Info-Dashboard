import React, { useState } from "react";

function WeatherSearch() {
  // --- Define state variables ---
  const [city, setCity] = useState(""); // Stores user input
  const [weather, setWeather] = useState(null); // Stores API weather data
  const [loading, setLoading] = useState(false); // Tracks loading state
  const [error, setError] = useState(null); // Stores error message if any

  const API_KEY = "887e68441bc7dd8a736afb677fcd5043"; // OpenWeatherMap key

  // --- Handle Search Button Click ---
  const handleSearch = async () => {
    if (!city) return; // Skip empty input

    // Reset states before each request
    setWeather(null);
    setError(null);
    setLoading(true); // ⏳ Trigger loading state

    try {
      // --- API Call ---
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        // Handle specific error cases from API
        if (response.status === 404) throw new Error("City not found ❌");
        if (response.status === 429) throw new Error("API limit exceeded ⚠️");
        throw new Error("Failed to fetch weather data.");
      }

      // ✅ Success: Parse and store data
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      // ❌ Handle network or API errors
      setError(err.message || "Network error occurred.");
    } finally {
      // 🔁 Always end loading state
      setLoading(false);
    }
  };

  return (
    <div>
      {/* --- Input + Button --- */}
      <input
        type="text"
        value={city}
        placeholder="Enter city name..."
        onChange={(e) => setCity(e.target.value)}
      />
      <br />
      <button onClick={handleSearch}>Search</button>

      {/* --- Loading State --- */}
      {loading && <div className="loading">Loading weather data...</div>}

      {/* --- Error State --- */}
      {error && <div className="error">{error}</div>}

      {/* --- Success State --- */}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>🌡️ Temperature: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌥️ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherSearch;
