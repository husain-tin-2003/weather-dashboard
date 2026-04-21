import {
  WiThermometer,
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiSunrise,
  WiSunset,
} from "react-icons/wi";
import { FaMapMarkerAlt } from "react-icons/fa";

function CurrentWeather({ weather, unit, onLocationClick }) {
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const tempUnit = unit === "metric" ? "°C" : "°F";
  const speedUnit = unit === "metric" ? "m/s" : "mph";

  return (
    <div className="row justify-content-center mb-4">
      <div className="col-lg-8">
        <div className="card current-weather-card bg-white bg-opacity-10 text-white border-0 shadow-lg">
          <div className="card-body p-4">
            <div className="row align-items-center">
              <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
                  <FaMapMarkerAlt className="me-2" size={24} />
                  <h2 className="mb-0">
                    {weather.name}, {weather.sys.country}
                  </h2>
                </div>

                <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                  <img
                    src={getWeatherIcon(weather.weather[0].icon)}
                    alt={weather.weather[0].description}
                    className="weather-icon-large"
                  />
                  <div>
                    <h1 className="display-1 fw-bold mb-0">
                      {Math.round(weather.main.temp)}
                      {tempUnit}
                    </h1>
                    <p className="fs-4 text-capitalize mb-0">
                      {weather.weather[0].description}
                    </p>
                  </div>
                </div>

                <p className="mt-3 mb-0">
                  Feels like {Math.round(weather.main.feels_like)}
                  {tempUnit}
                </p>
              </div>

              <div className="col-md-6">
                <div className="row g-3">
                  <div className="col-6">
                    <div className="weather-detail-card p-3 rounded">
                      <div className="d-flex align-items-center mb-2">
                        <WiHumidity size={32} className="me-2" />
                        <span className="text-white-50">Humidity</span>
                      </div>
                      <h4 className="mb-0">{weather.main.humidity}%</h4>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="weather-detail-card p-3 rounded">
                      <div className="d-flex align-items-center mb-2">
                        <WiStrongWind size={32} className="me-2" />
                        <span className="text-white-50">Wind Speed</span>
                      </div>
                      <h4 className="mb-0">
                        {weather.wind.speed} {speedUnit}
                      </h4>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="weather-detail-card p-3 rounded">
                      <div className="d-flex align-items-center mb-2">
                        <WiBarometer size={32} className="me-2" />
                        <span className="text-white-50">Pressure</span>
                      </div>
                      <h4 className="mb-0">{weather.main.pressure} hPa</h4>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="weather-detail-card p-3 rounded">
                      <div className="d-flex align-items-center mb-2">
                        <WiThermometer size={32} className="me-2" />
                        <span className="text-white-50">Visibility</span>
                      </div>
                      <h4 className="mb-0">
                        {(weather.visibility / 1000).toFixed(1)} km
                      </h4>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="weather-detail-card p-3 rounded">
                      <div className="d-flex align-items-center mb-2">
                        <WiSunrise size={32} className="me-2" />
                        <span className="text-white-50">Sunrise</span>
                      </div>
                      <h5 className="mb-0">
                        {formatTime(weather.sys.sunrise)}
                      </h5>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="weather-detail-card p-3 rounded">
                      <div className="d-flex align-items-center mb-2">
                        <WiSunset size={32} className="me-2" />
                        <span className="text-white-50">Sunset</span>
                      </div>
                      <h5 className="mb-0">{formatTime(weather.sys.sunset)}</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
