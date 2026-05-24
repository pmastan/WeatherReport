function SearchBar({ city, setCity, getWeatherData }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={() => getWeatherData(city)}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;