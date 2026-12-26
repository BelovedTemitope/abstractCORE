/* Stand-in for a payment company. The provider hasn't been chosen, so this only pretends. */
export async function charge({ amount, card, reference }) {
  if (card === "declined") throw new Error("the card was declined");
  return { id: `pay_${reference}_${Date.now()}`, amount };
}
