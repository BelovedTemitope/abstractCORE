import { ask } from "./ask.js";

/* Weather services work with a position on the map, not a name. */
export async function findPlace(name) {
  const answer = await ask("https://geocoding-api.open-meteo.com/v1/search", { name, count: 1, language: "en" });
  const place = answer.results?.[0];
  if (!place) throw new Error(`Couldn't find a place called ${name}`);
  return { name: place.name, country: place.country, latitude: place.latitude, longitude: place.longitude };
}
