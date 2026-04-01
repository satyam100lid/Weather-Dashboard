import { useState } from "react";
import { getCoordinates, getWeather } from "../services/weatherApi";
import Graph from "./Graph";

const Tab1 = () => {
const [graphData, setGraphData] = useState([]);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
 const handleSearch = async () => {
    
    if (!city) {
  alert("Please enter a city");
  return;
}
setLoading(true);
  try {
    const coords = await getCoordinates(city);

    if (!coords) {
      alert("City not found ");
      return;
    }

    const data = await getWeather(coords.latitude, coords.longitude);

    const formattedData = data.daily.time.map((date, index) => {
      return {
        year: date,
        temp: data.daily.temperature_2m_max[index],
      };
    });

    setGraphData(formattedData);
  } catch (err) {
    console.log(err);
  }setLoading(false);
};

  return (
    <div>
      <h2>Tab 1</h2>

      <input
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>
      {loading && <p>Loading...</p>}

      {weather && (
  <div>
    <h3>City: {city}</h3>
    <h3>Temperature: {weather.daily.temperature_2m_max[0]}°C</h3>
  </div>
)}
      <Graph data={graphData} />
    </div>
  );
};

export default Tab1;