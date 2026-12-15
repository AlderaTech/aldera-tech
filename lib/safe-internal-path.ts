export function getSafeInternalPath(
  value: string | null | undefined,
  defaultPath: string
): string {
  if (!value || typeof value !== "string") return defaultPath;

  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed.includes("://")
  ) {
    return defaultPath;
  }

  return trimmed;
}
