import { ask } from "./ask.js";

export async function getWeather({ latitude, longitude }) {
  const answer = await ask("https://api.open-meteo.com/v1/forecast", {
    latitude,
    longitude,
    current: "temperature_2m,weather_code,wind_speed_10m",
    timezone: "auto",
  });
  return {
    temperature: answer.current.temperature_2m,
    wind: answer.current.wind_speed_10m,
    code: answer.current.weather_code,
  };
}
