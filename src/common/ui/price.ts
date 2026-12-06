const CURRENCY_PREFIX = 'Rs.';
const DEFAULT_QUANTITY = 1;

type PricedLine = { price: number; quantity?: number };

export const formatPrice = (amount: number) => `${CURRENCY_PREFIX} ${amount}`;

export const calculateTotal = (lines: PricedLine[]) =>
  lines.reduce((sum, line) => sum + line.price * (line.quantity ?? DEFAULT_QUANTITY), 0);
