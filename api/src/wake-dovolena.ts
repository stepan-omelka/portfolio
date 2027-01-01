import type { ServerResponse } from "node:http";

const LIVENESS = "https://dovolena.onrender.com/actuator/health/liveness";

/** Wakes Hollydays, the holiday planner, if Render's free plan has put it to sleep; it normally stays up by itself. */
export default async function wakeDovolena(_request: unknown, response: ServerResponse) {
  const status = await requestLiveness();
  response.statusCode = status === 200 ? 200 : 502;
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify({ dovolena: status }));
}

// A cold start there takes about a minute. Must end before maxDuration in vercel.json.
async function requestLiveness(): Promise<number | "unreachable"> {
  try {
    return (await fetch(LIVENESS, { signal: AbortSignal.timeout(100_000) })).status;
  } catch {
    return "unreachable";
  }
}
