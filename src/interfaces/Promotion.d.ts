export interface IPromotion {
  id: number;
  name: string;
  slug: string;
  type: number;
  enabled: number;
  image: string;
}

export interface IPromotionSlug {
  products: PromotionProduct[];
  total: number;
  promotion: Promotion;
}

export interface PromotionProduct {
  id: number;
  name: string;
  slug: string;
  sku: string;
  short_desc: string;
  category_id: number;
  brand_id: number;
  price: string;
  mrp_price: string;
  show_stock_out: number;
  refundable: number;
  mpq: number;
  lsqw: number;
  shipping_cost: string;
  max_quantity: number;
  min_quantity: number;
  tax: number;
  age_group: number;
  cover: string;
}

export interface Promotion {
  id: number;
  name: string;
  slug: string;
  type: number;
  image: string;
}
