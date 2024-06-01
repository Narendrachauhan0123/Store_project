import { IProduct } from "@interfaces/Product";
import { ICartItem, ISummary } from "@interfaces/Cart";

export function generateCartItem(item: IProduct, quantity: number): ICartItem {
  const { id, name, cover, price, mrp_price, unit = 1, stock = 5 } = item;
  const image = cover || item.thumb;
  const taxPrice = +((item.price / 100) * item.tax).toFixed(2);
  const price_minus_tax = (item.price - taxPrice).toFixed(2);
  const total = (item.price * quantity).toFixed(2);
  const subtotal = (+price_minus_tax * quantity).toFixed(2);

  return {
    id,
    name,
    unit,
    cover: image,
    stock,
    price,
    mrp_price,
    quantity: 1,
    total,
    subtotal,
    tax:item.tax,
    taxPrice,
  };
}

export const getCartSummary = (items?: ICartItem[]): ISummary =>
{
  if(!items?.length) return {
    totalSubTotal:0,
    totalMRP: 0,
    totalTax: 0,
    total: 0,
    shipping: 0
  }
  let total = 0, shipping = 0, totalSubTotal= 0, mrp = 0, tax = 0;
  items.map(item => {
      total = total + +item.total;
      totalSubTotal = totalSubTotal + +item.subtotal;
      mrp = mrp + +(item.mrp_price);
      tax = tax + +(item.taxPrice);
  })
  return {
    totalSubTotal:totalSubTotal,
    totalMRP: mrp,
    totalTax: tax,
    total: total,
    shipping: shipping
  }
}