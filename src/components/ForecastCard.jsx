function ForecastCard({ item }) {
  return (
    <div className="forecast-card">
      <p>
        {new Date(item.dt_txt).toLocaleDateString("en-US", {
          weekday: "short",
        })}
      </p>

      <img
        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
        alt="forecast"
      />

      <h3>{Math.round(item.main.temp)}°C</h3>
    </div>
  );
}

export default ForecastCard;