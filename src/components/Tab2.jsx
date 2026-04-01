import { useState } from "react";
import { getCoordinates, getWeather } from "../services/weatherApi";

const cache = {}; 

const Tab2 = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const handleSearch = async () => {
    if (!city) {
  alert("Please enter a city ");
  return;
}
    try {
      if (cache[city]) {
        console.log("From Cache ");
        setWeather(cache[city]);
        return;
      }
      const coords = await getCoordinates(city);

      if (!coords) {
        alert("City not found ");
        return;
      }
      const data = await getWeather(coords.latitude, coords.longitude);

      cache[city] = data;

      console.log("From API ");

      setWeather(data);
    } catch (err) {
      console.log(err);
      alert("Error aaya ");
    }
  };

  return (
    <div>
      <h2>Tab 2 (Advanced)</h2>

      <input
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {weather && (
  <div>
    <h3>Temperature: {weather.daily.temperature_2m_max[0]}°C</h3>
  </div>
)}
    </div>
  );
};

export default Tab2;