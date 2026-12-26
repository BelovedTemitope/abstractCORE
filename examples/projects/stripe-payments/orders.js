const fulfilled = new Map();   // sample only: keep these in your database

/* Safe to call twice for the same order. */
export function fulfil(session) {
  const order = session.client_reference_id;
  if (fulfilled.has(order)) return "already sent";
  fulfilled.set(order, session.payment_intent);
  return "packing the order";
}
