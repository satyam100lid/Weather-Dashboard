import axios from "axios";
export const getCoordinates = async (city) => {
  const res = await axios.get(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );

  return res.data.results?.[0]; 
};
export const getWeather = async (lat, lon) => {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max&timezone=auto`
  );

  const data = await res.json();
  return data;
};