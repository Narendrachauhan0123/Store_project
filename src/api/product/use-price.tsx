export function formatPrice(amount:number) {
  return Math.floor(amount);
}

export function formatVariantPrice({
  amount,
  baseAmount,
}: {
  baseAmount: number;
  amount: number;
}) {
  const hasDiscount = baseAmount > amount;
  const discount = hasDiscount
    ? Math.floor(((baseAmount - amount) / baseAmount) * 100)
    : "";

  const price = formatPrice(amount);
  const basePrice = hasDiscount ? formatPrice(amount): "";
  const currencyCode = "₹";

  return { price, basePrice, discount, currencyCode};
}

export default function usePrice(
  data: {
    amount?: number;
    mrp_price?: number;
    currencyCode?: string;
  }
):IPriceProps{
  const currencyCode = "₹";
  if(!data.amount) return {price: 0, basePrice:0, currencyCode, discount: 0};
  const amount =  Math.floor(data.amount);
  const mrp_price = data.mrp_price ? Math.floor(data.mrp_price) : 0;

  if(!mrp_price) return {price:amount, basePrice:0, currencyCode, discount: 0};

  const discount = Math.floor(((mrp_price - amount) / mrp_price) * 100);

  return {discount, price:amount, basePrice:mrp_price, currencyCode};
}

interface IPriceProps{
  price:number; 
  basePrice:number;
  discount:number;
  currencyCode:string;
}


export const CURRENCY_ICON = "₹ ";