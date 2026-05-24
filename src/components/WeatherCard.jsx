function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather"
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <p className="description">
        {weather.weather[0].description}
      </p>

      <div className="weather-info">
        <div>
          <p>Humidity</p>
          <h3>{weather.main.humidity}%</h3>
        </div>

        <div>
          <p>Wind</p>
          <h3>{weather.wind.speed} km/h</h3>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;