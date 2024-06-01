export interface ICartItem {
    id: number
    name: string
    price: number
    mrp_price: number
    unit: number;
    cover?: string;
    stock: number;
    quantity: number;
    cover: string;
    total: number | string;
    subtotal: number | string;
    tax: number | string;
    taxPrice: number | string;
}

export interface ISummary {
    totalMRP: number;
    totalSubTotal: number;
    totalTax: number;
    total: number;
    shipping: number;
}