export type ContactMessage = { name: string; email: string; subject: string; message: string };

const LIMITS: Record<keyof ContactMessage, number> = { name: 100, email: 200, subject: 200, message: 5000 };

/** Returns the trimmed message, or null when a field is missing, too long or not an email. */
export function parseContact(body: unknown): ContactMessage | null {
  if (typeof body !== 'object' || body === null) return null;
  const input = body as Record<string, unknown>;
  const out = {} as ContactMessage;
  for (const key of Object.keys(LIMITS) as (keyof ContactMessage)[]) {
    const value = input[key];
    if (typeof value !== 'string' || !value.trim() || value.length > LIMITS[key]) return null;
    out[key] = value.trim();
  }
  // One plain address only: it goes into the reply-to header.
  return /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(out.email) ? out : null;
}
