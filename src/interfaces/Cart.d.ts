export interface ICartItem {
    id: number
    name: string
    price: number
    mrp_price: number
    unit: number;
    cover?: string;
    stock?: number;
    quantity: number;
    total: number | string;
    tax: number;
    taxPrice: number | string;
    max_quantity:number
}

export interface ISummary {
    totalMRP: number;
    totalSubTotal: number;
    totalTax: number;
    total: number;
    shipping: number;
}