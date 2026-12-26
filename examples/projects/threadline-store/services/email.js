/* Stand-in for an email service. It keeps messages instead of sending them. */
export const outbox = [];

export async function send(to, subject, text) {
  outbox.push({ to, subject, text });
}
