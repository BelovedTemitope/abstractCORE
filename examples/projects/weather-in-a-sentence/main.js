import { findPlace } from "./places.js";
import { getWeather } from "./forecast.js";
import { describe } from "./words.js";

export async function weatherFor(name) {
  const place = await findPlace(name);
  const weather = await getWeather(place);
  return describe(place, weather);
}

const asked = process.argv.slice(2).join(" ");
if (asked) {
  try { console.log(await weatherFor(asked)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
