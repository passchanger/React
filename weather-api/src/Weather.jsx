import { useEffect, useState } from "react";

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      " https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.20&current_weather=true",
    )
      .then((res) => res.json())
      .then((data) => {
        setWeather(data.current_weather);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading weather data...</h2>;
  }
  return (
    <div>
      <h1>Weather Report</h1>
      <p>Timing: {weather.time}</p>
      <p>Temperature: {weather.temperature}C</p>
      <p>Wind Speed: {weather.windspeed} km/h</p>
    </div>
  );
}
