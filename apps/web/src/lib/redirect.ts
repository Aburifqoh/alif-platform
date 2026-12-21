/** Only allow same-site relative paths. Blocks protocol-relative and external URLs. */
export function safeRedirect(value: string | null | undefined, fallback = "/portal") {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  return value;
}
