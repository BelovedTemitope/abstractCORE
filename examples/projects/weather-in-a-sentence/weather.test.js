import test from "node:test";
import assert from "node:assert/strict";
import { weatherFor } from "./main.js";

/* Made-up answers, so the check runs without the internet. */
const pretend = (status, body) => new Response(JSON.stringify(body), { status });

test("a place becomes a sentence", async () => {
  const asked = [];
  globalThis.fetch = async url => {
    asked.push(url);
    return url.hostname.startsWith("geocoding")
      ? pretend(200, { results: [{ name: "Lagos", country: "Nigeria", latitude: 6.45, longitude: 3.39 }] })
      : pretend(200, { current: { temperature_2m: 30.6, weather_code: 2, wind_speed_10m: 11.2 } });
  };
  assert.equal(await weatherFor("Lagos"), "Lagos is partly cloudy or overcast, 31°C with wind at 11 km/h.");
  assert.equal(asked[1].searchParams.get("latitude"), "6.45");
});

test("an unknown place and a refused request are explained", async () => {
  globalThis.fetch = async () => pretend(200, {});
  await assert.rejects(weatherFor("Nowhereville"), /Couldn't find/);
  globalThis.fetch = async () => pretend(400, { error: true, reason: "Bad latitude" });
  await assert.rejects(weatherFor("Lagos"), /Bad latitude/);
});
