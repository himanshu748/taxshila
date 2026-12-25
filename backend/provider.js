export class ServiceError extends Error {
  constructor(code, status = 502) {
    super(code);
    this.status = status;
  }
}

// Keep credentials inside this adapter. Never forward raw vendor error bodies.
export function sarvam(
  key,
  {
    send = globalThis.fetch.bind(globalThis),
    timeout = 20000,
    maxParallel = 4,
    maxRequests = 120,
  } = {},
) {
  let active = 0,
    remaining = maxRequests;
  return async function call(path, data) {
    if (!key) throw new ServiceError("offline", 503);
    if (active >= maxParallel || remaining <= 0)
      throw new ServiceError("capacity", 429);
    const form = data instanceof FormData;
    active++;
    remaining--;
    try {
      const response = await send("https://api.sarvam.ai/" + path, {
        method: "POST",
        headers: {
          "api-subscription-key": key,
          ...(form ? {} : { "Content-Type": "application/json" }),
        },
        body: form ? data : JSON.stringify(data),
        signal: AbortSignal.timeout(timeout),
      });
      if (!response.ok)
        throw new ServiceError(
          response.status === 429 ? "capacity" : "provider",
          response.status === 429 ? 429 : 502,
        );
      return await response.json();
    } catch (e) {
      if (e instanceof ServiceError) throw e;
      throw new ServiceError(
        e.name === "TimeoutError" ? "timeout" : "provider",
        e.name === "TimeoutError" ? 504 : 502,
      );
    } finally {
      active--;
    }
  };
}
