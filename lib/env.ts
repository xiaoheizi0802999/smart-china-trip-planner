function readEnv(name: string) {
  const value = process.env[name]?.trim();
  return value && !isPlaceholder(value) ? value : undefined;
}

function isPlaceholder(value: string) {
  const normalized = value.toLowerCase();
  return (
    normalized.startsWith("your-") ||
    normalized.includes("your-project-ref") ||
    normalized === "public-anon-key" ||
    normalized === "https://example.supabase.co"
  );
}

const configuredSupabaseUrl = readEnv("NEXT_PUBLIC_SUPABASE_URL");
const configuredSupabaseAnonKey = readEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY");

export const supabaseUrl = configuredSupabaseUrl || "https://example.supabase.co";

export const supabaseAnonKey = configuredSupabaseAnonKey || "public-anon-key";

export const supabaseServiceRoleKey = readEnv("SUPABASE_SERVICE_ROLE_KEY");

export const deepseekApiKey = readEnv("DEEPSEEK_API_KEY");

export const deepseekApiUrl =
  readEnv("DEEPSEEK_API_URL") || "https://api.deepseek.com/chat/completions";

export const deepseekModel = readEnv("DEEPSEEK_MODEL") || "deepseek-v4-flash";

export function hasSupabaseConfig() {
  return Boolean(configuredSupabaseUrl && configuredSupabaseAnonKey);
}

export function hasSupabaseServiceRole() {
  return Boolean(supabaseServiceRoleKey);
}

export function hasDeepSeekConfig() {
  return Boolean(deepseekApiKey);
}
