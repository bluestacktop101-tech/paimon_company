export function unquote(value: string) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function envValue(name: string) {
  const value = process.env[name];
  return typeof value === "string" ? unquote(value) : "";
}

export function supabaseUrl() {
  return (
    envValue("NEXT_PUBLIC_SUPABASE_URL") ||
    envValue("SUPABASE_URL") ||
    envValue("VITE_SUPABASE_URL")
  );
}

export function supabaseAnonKey() {
  return (
    envValue("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY") ||
    envValue("SUPABASE_PUBLISHABLE_KEY") ||
    envValue("VITE_SUPABASE_PUBLISHABLE_KEY")
  );
}
