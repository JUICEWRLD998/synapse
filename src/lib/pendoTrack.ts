const PENDO_TRACK_URL = "https://data.pendo.io/data/track";
const PENDO_INTEGRATION_KEY = "a3fe21b0-6314-418d-851f-1454ba1a4d5f";

export async function pendoTrackServer(
  event: string,
  properties: Record<string, string | number | boolean> = {},
  visitorId = "system",
  accountId = "system",
): Promise<void> {
  try {
    await fetch(PENDO_TRACK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-pendo-integration-key": PENDO_INTEGRATION_KEY,
      },
      body: JSON.stringify({
        type: "track",
        event,
        visitorId,
        accountId,
        timestamp: Date.now(),
        properties,
      }),
    });
  } catch (err) {
    console.error("Pendo server-side track error:", err);
  }
}
