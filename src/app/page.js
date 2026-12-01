"use client";

import { useState, useEffect } from "react";
import "./globals.css";

export default function Home() {
  const [city, setCity] = useState("Bengaluru");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getWeather(searchCity) {
    if (!searchCity.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(searchCity)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Weather not found.");
      }

      setWeather(data);
      setCity(data.location.name);

    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      getWeather("Bengaluru");
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    getWeather(city);
  }

  return (
    <main className={"container"}>
      <div className={"weatherCard"}>

        <h1 className={"heading"}>Weather App</h1>
        <p className={"subtitle"}>
          Discover the weather around you
        </p>

        <form onSubmit={handleSubmit} className={"searchForm"}>
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={"input"}
          />

          <button type="submit" className={"searchButton"}>
            Search
          </button>
        </form>

        {loading && (
          <p className={"message"}>Loading weather...</p>
        )}

        {error && (
          <p className={"error"}>{error}</p>
        )}

        {weather && !loading && (
          <section className={"weatherInfo"}>

            <h2>{weather.location.name}</h2>

            <p className={"country"}>
              {weather.location.region
                ? `${weather.location.region}, `
                : ""}
              {weather.location.country}
            </p>

            <img
              src={`https:${weather.current.condition.icon}`}
              alt={weather.current.condition.text}
              width="100"
              height="100"
            />

            <h1 className={"temperature"}>
              {Math.round(weather.current.temp_c)}°C
            </h1>

            <p className={"condition"}>
              {weather.current.condition.text}
            </p>

            <p className={"updated"}>
              Updated: {weather.current.last_updated}
            </p>

            <div className={"details"}>

              <div className={"detailBox"}>
                <span>🌡️</span>
                <p>Feels Like</p>
                <h3>{weather.current.feelslike_c}°C</h3>
              </div>

              <div className={"detailBox"}>
                <span>💧</span>
                <p>Humidity</p>
                <h3>{weather.current.humidity}%</h3>
              </div>

              <div className={"detailBox"}>
                <span>💨</span>
                <p>Wind Speed</p>
                <h3>{weather.current.wind_kph} km/h</h3>
              </div>

              <div className={"detailBox"}>
                <span>☀️</span>
                <p>UV Index</p>
                <h3>{weather.current.uv}</h3>
              </div>

              <div className={"detailBox"}>
                <span>👁️</span>
                <p>Visibility</p>
                <h3>{weather.current.vis_km} km</h3>
              </div>

              <div className={"detailBox"}>
                <span>🌧️</span>
                <p>Precipitation</p>
                <h3>{weather.current.precip_mm} mm</h3>
              </div>

            </div>
          </section>
        )}

        <footer className={"footer"}>
          Powered by WeatherAPI.com
        </footer>

      </div>
    </main>
  );
}