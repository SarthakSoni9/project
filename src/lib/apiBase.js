function normalizeBaseUrl(value) {
  return value?.trim()?.replace(/\/$/, "");
}

export function getApiBaseUrls() {
  const configuredBaseUrl = normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL);

  if (configuredBaseUrl) {
    return [configuredBaseUrl];
  }

  if (typeof window !== "undefined") {
    const { protocol, hostname } = window.location;

    return [
      "",
      `${protocol}//${hostname}:3003`,
      `${protocol}//${hostname}:3002`,
      "http://localhost:3003",
      "http://localhost:3002",
    ];
  }

  return ["", "http://localhost:3003", "http://localhost:3002"];
}

export function buildApiUrl(baseUrl, path) {
  return `${baseUrl}${path}`;
}

export async function apiFetch(path, options = {}) {
  const baseUrls = getApiBaseUrls();
  let lastResponse = null;
  let lastError = null;
  let sawNotFound = false;

  for (const baseUrl of baseUrls) {
    try {
      const response = await fetch(buildApiUrl(baseUrl, path), options);

      if (response.status === 404) {
        sawNotFound = true;
        lastResponse = response;
        continue;
      }

      return response;
    } catch (error) {
      lastError = error;
    }
  }

  if (lastResponse) {
    if (sawNotFound) {
      throw new Error("Aura backend is not running. Start it with: npm run server");
    }

    return lastResponse;
  }

  throw (
    lastError ?? new Error("Aura backend is not running. Start it with: npm run server")
  );
}
