import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");

  return (
    <div className="app">
      <h1>TravelGenius ✈️</h1>

      <SearchBar setCity={setCity} />

      {city && <WeatherCard city={city} />}
    </div>
  );
}

export default App;