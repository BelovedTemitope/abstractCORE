/* Sends one question to a web address and gives back the answer as data. */
export async function ask(address, details) {
  const url = new URL(address);
  for (const [name, value] of Object.entries(details)) url.searchParams.set(name, value);

  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(answer.reason ?? `The weather service answered ${response.status}`);
  return answer;
}
