import ForecastCard from "./ForecastCard";

function ForecastList({ forecast }) {
  return (
    <div>
      <h2 className="forecast-title">5-Day Forecast</h2>

      <div className="forecast-list">
        {forecast.map((item) => (
          <ForecastCard key={item.dt} item={item} />
        ))}
      </div>
    </div>
  );
}

export default ForecastList;