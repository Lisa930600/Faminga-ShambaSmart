export function getPublicSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return {
    url,
    publishableKey,
    configured: Boolean(url && publishableKey),
  };
}

export function isProductionRuntime() {
  return process.env.NODE_ENV === "production";
}

export function assertConfigured(name: string, configured: boolean) {
  if (!configured && isProductionRuntime()) {
    throw new Error(`${name} is not configured. Production integrations fail closed.`);
  }
}

export function getSensorIngestToken() {
  return process.env.SENSOR_INGEST_TOKEN;
}

export function getCopernicusConfig() {
  return {
    clientId: process.env.COPERNICUS_CLIENT_ID,
    clientSecret: process.env.COPERNICUS_CLIENT_SECRET,
    configured: Boolean(process.env.COPERNICUS_CLIENT_ID && process.env.COPERNICUS_CLIENT_SECRET),
  };
}
