export const SEEDED_ACCOUNT_EMAILS = [
  "gading@gmail.com",
  "dery@gmail.com",
  "rafli@gmail.com",
  "gading-client@gmail.com",
  "dery-client@gmail.com",
  "rafli-client@gmail.com",
] as const;

const SEEDED_ACCOUNT_EMAIL_SET = new Set<string>(SEEDED_ACCOUNT_EMAILS);

export function isSeededAccountEmail(
  email: string | null | undefined
): boolean {
  return email ? SEEDED_ACCOUNT_EMAIL_SET.has(email.toLowerCase()) : false;
}

export function requiresSeededPasswordChange(
  email: string | null | undefined,
  mustChangePassword: boolean | null | undefined
): boolean {
  return (
    mustChangePassword === true ||
    (mustChangePassword == null && isSeededAccountEmail(email))
  );
}
