/* The service sends a number for the sky. Each range covers one kind of weather. */
const SKY = [[0, "clear"], [3, "partly cloudy or overcast"], [48, "foggy"], [57, "drizzling"], [67, "raining"],
  [77, "snowing"], [82, "showery"], [86, "snowing in showers"], [99, "stormy"]];

export function skyInWords(code) {
  return SKY.find(([last]) => code <= last)?.[1] ?? "hard to describe";
}

export function describe(place, { temperature, wind, code }) {
  return `${place.name} is ${skyInWords(code)}, ${Math.round(temperature)}°C with wind at ${Math.round(wind)} km/h.`;
}
