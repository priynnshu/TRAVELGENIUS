import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

function WeatherCard({ city }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const data = await getWeather(city);
        console.log(data); // Check if data is coming
        setWeather(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchWeather();
  }, [city]);

  if (!weather) return <p>Loading weather...</p>;

  return (
    <div className="card">
      <h2>{weather.name}</h2>
      <p>🌡 Temperature: {weather.main.temp}°C</p>
      <p>☁ Weather: {weather.weather[0].description}</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>🌬 Wind: {weather.wind.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;