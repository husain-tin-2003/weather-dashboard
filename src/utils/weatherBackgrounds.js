export const getWeatherBackground = (weatherMain, iconCode) => {
  const isDay = iconCode.includes("d");

  const weatherMap = {
    Clear: isDay ? "clear-day" : "clear-night",
    Clouds: isDay ? "cloudy-day" : "cloudy-night",
    Rain: "rainy",
    Drizzle: "rainy",
    Thunderstorm: "stormy",
    Snow: "snowy",
    Mist: "misty",
    Fog: "misty",
    Haze: "misty",
  };

  return weatherMap[weatherMain] || "clear-day";
};
