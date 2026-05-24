import { useEffect, useState } from "react";

function App() {
  const API_KEY = "5b45cb301bf6655c9f0f5314e94624de";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [locationName, setLocationName] = useState("");

  // =========================
  // Fetch Weather By Coordinates
  // =========================
  const getWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError("");

      // Current Weather
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      const weatherData = await weatherRes.json();

      if (weatherData.cod !== 200) {
        throw new Error(weatherData.message);
      }

      setWeather(weatherData);
      setCity(weatherData.name);
      setLocationName(weatherData.name);

      // Forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      const forecastData = await forecastRes.json();

      const dailyForecast = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Get Live Current Location
  // =========================
  const getLiveLocationWeather = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        getWeatherByCoords(latitude, longitude);
      },
      (err) => {
        setLoading(false);

        if (err.code === 1) {
          setError("Please allow location access");
        } else if (err.code === 2) {
          setError("Location unavailable");
        } else if (err.code === 3) {
          setError("Location request timeout");
        } else {
          setError("Failed to get location");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // =========================
  // Search Weather By City
  // =========================
  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Enter city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Get city coordinates first
      const cityRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const cityData = await cityRes.json();

      if (cityData.cod !== 200) {
        throw new Error(cityData.message);
      }

      getWeatherByCoords(cityData.coord.lat, cityData.coord.lon);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // =========================
  // Auto Load Live Location
  // =========================
  useEffect(() => {
    getLiveLocationWeather();
  }, []);

  // =========================
  // Live Date & Time
  // =========================
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #0f172a, #1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "750px",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
          padding: "30px",
          color: "white",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
          🌦 Live Weather App
        </h1>

        <p
          style={{
            textAlign: "center",
            opacity: 0.8,
            marginBottom: "25px",
          }}
        >
          {time.toLocaleString("en-IN")}
        </p>

        {/* Search */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "25px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                searchWeather();
              }
            }}
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              fontSize: "16px",
            }}
          />

          <button
            onClick={searchWeather}
            style={{
              padding: "14px 20px",
              borderRadius: "10px",
              border: "none",
              background: "#0ea5e9",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Search
          </button>

          <button
            onClick={getLiveLocationWeather}
            style={{
              padding: "14px 20px",
              borderRadius: "10px",
              border: "none",
              background: "#22c55e",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Live Location
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <h3 style={{ textAlign: "center" }}>
            Loading weather...
          </h3>
        )}

        {/* Error */}
        {error && (
          <h3
            style={{
              textAlign: "center",
              color: "#ff6b6b",
            }}
          >
            {error}
          </h3>
        )}

        {/* Weather */}
        {weather && (
          <div style={{ textAlign: "center" }}>
            <h2>
              📍 {locationName}, {weather.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt="weather"
            />

            <h1
              style={{
                fontSize: "70px",
                margin: "0",
              }}
            >
              {Math.round(weather.main.temp)}°C
            </h1>

            <h3
              style={{
                textTransform: "capitalize",
                marginBottom: "30px",
              }}
            >
              {weather.weather[0].description}
            </h3>

            {/* Weather Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(140px,1fr))",
                gap: "15px",
                marginBottom: "40px",
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  padding: "20px",
                  borderRadius: "15px",
                }}
              >
                <p>Humidity</p>
                <h2>{weather.main.humidity}%</h2>
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  padding: "20px",
                  borderRadius: "15px",
                }}
              >
                <p>Wind Speed</p>
                <h2>{weather.wind.speed} m/s</h2>
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  padding: "20px",
                  borderRadius: "15px",
                }}
              >
                <p>Feels Like</p>
                <h2>{Math.round(weather.main.feels_like)}°C</h2>
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  padding: "20px",
                  borderRadius: "15px",
                }}
              >
                <p>Pressure</p>
                <h2>{weather.main.pressure}</h2>
              </div>
            </div>

            {/* Forecast */}
            <h2 style={{ marginBottom: "20px" }}>
              5-Day Forecast
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(120px,1fr))",
                gap: "15px",
              }}
            >
              {forecast.map((item) => (
                <div
                  key={item.dt}
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    padding: "15px",
                    borderRadius: "15px",
                  }}
                >
                  <h4>
                    {new Date(item.dt * 1000).toLocaleDateString(
                      "en-IN",
                      {
                        weekday: "short",
                      }
                    )}
                  </h4>

                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    alt="forecast"
                  />

                  <h3>{Math.round(item.main.temp)}°C</h3>

                  <p
                    style={{
                      fontSize: "14px",
                      textTransform: "capitalize",
                    }}
                  >
                    {item.weather[0].description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;