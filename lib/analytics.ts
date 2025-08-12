export type ErrorAggregate = { key: string; count: number };

export async function logEvent(name: string, payload: Record<string, unknown> = {}) {
  if (process.env.NODE_ENV === "development") {
    console.debug("[logEvent]", name, payload);
  }
}