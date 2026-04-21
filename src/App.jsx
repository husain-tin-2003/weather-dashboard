import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import RecentSearches from "./components/RecentSearches";
import UnitToggle from "./components/UnitToggle";
import { getWeatherBackground } from "./utils/weatherBackgrounds";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState("metric"); // 'metric' or 'imperial'
  const [recentSearches, setRecentSearches] = useState([]);
  const [backgroundClass, setBackgroundClass] = useState("clear-day");

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
    // Get user's location on mount
    getCurrentLocationWeather();
  }, []);

  // Save recent searches to localStorage
  useEffect(() => {
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  const getCurrentLocationWeather = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
          console.error("Geolocation error:", error);
          // Default to a city if geolocation fails
          fetchWeatherByCity("London");
        },
      );
    } else {
      fetchWeatherByCity("London");
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const currentRes = await axios.get(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`,
      );

      setCurrentWeather(currentRes.data);
      setBackgroundClass(
        getWeatherBackground(
          currentRes.data.weather[0].main,
          currentRes.data.weather[0].icon,
        ),
      );
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError(null);

    try {
      const currentRes = await axios.get(
        `${BASE_URL}/weather?q=${city}&units=${unit}&appid=${API_KEY}`,
      );

      setCurrentWeather(currentRes.data);
      setBackgroundClass(
        getWeatherBackground(
          currentRes.data.weather[0].main,
          currentRes.data.weather[0].icon,
        ),
      );

      // Add to recent searches
      addToRecentSearches(city);
    } catch (err) {
      setError(
        `Failed to fetch weather for "${city}". Please check the city name and try again.`,
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToRecentSearches = (city) => {
    const cityName = city.trim();
    const updated = [
      cityName,
      ...recentSearches.filter(
        (c) => c.toLowerCase() !== cityName.toLowerCase(),
      ),
    ];
    setRecentSearches(updated.slice(0, 5)); // Keep only last 5 searches
  };

  const handleSearch = (city) => {
    if (city.trim()) {
      fetchWeatherByCity(city);
    }
  };

  const handleUnitToggle = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);

    // Refetch data with new unit if we have current weather
    if (currentWeather) {
      fetchWeatherByCity(currentWeather.name);
    }
  };

  const handleRecentSearchClick = (city) => {
    fetchWeatherByCity(city);
  };

  const handleLocationClick = () => {
    getCurrentLocationWeather();
  };

  return (
    <div className={`app-container ${backgroundClass}`}>
      <div className="overlay"></div>
      <div className="content-wrapper">
        <Header />

        <div className="container py-4">
          <div className="row justify-content-center mb-4">
            <div className="col-lg-8">
              <div className="d-flex gap-3 align-items-center flex-wrap">
                <div className="flex-grow-1">
                  <SearchBar onSearch={handleSearch} />
                </div>
                <UnitToggle unit={unit} onToggle={handleUnitToggle} />
              </div>
            </div>
          </div>

          {error && (
            <div className="row justify-content-center mb-4">
              <div className="col-lg-8">
                <div
                  className="alert alert-danger alert-dismissible fade show"
                  role="alert"
                >
                  <strong>Error:</strong> {error}
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setError(null)}
                  ></button>
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="row justify-content-center">
              <div className="col-auto">
                <div className="spinner-border text-light" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          )}

          {!loading && currentWeather && (
            <>
              <CurrentWeather
                weather={currentWeather}
                unit={unit}
                onLocationClick={handleLocationClick}
              />

              <RecentSearches
                searches={recentSearches}
                onSearchClick={handleRecentSearchClick}
              />
            </>
          )}

          {!loading && !currentWeather && !error && (
            <div className="row justify-content-center">
              <div className="col-lg-6 text-center">
                <div className="card bg-white bg-opacity-10 text-white border-0 shadow-lg">
                  <div className="card-body py-5">
                    <h3>Welcome to Weather Dashboard</h3>
                    <p className="mb-0">Search for a city to get started</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
