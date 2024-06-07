import { IAddress } from "./Address";

export interface IOrderProduct {
  product_id: number;
  quantity: number;
}

export interface IOrderList {
  current_page: number;
  data: IOrder[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: ILink[];
  next_page_url: any;
  path: string;
  per_page: number;
  prev_page_url: any;
  to: number;
  total: number;
}

export interface ILink {
  url?: string;
  label: string;
  active: boolean;
}

export interface IOrder {
  user_id: number;
  status: number;
  payment_method: number;
  payment_status: number;
  payment_tid: any;
  order_datetime: string;
  shipping_charge: string;
  shipping_id: number;
  billing_id: number;
  order_type: number;
  resource_url: string;
  updated_at: string;
  created_at: string;
  id: number;
  s_no: string;
  gatway_id: string;
  tax: string;
  discount: string;
  subtotal: string;
  total: string;
  products: IOrderProduct[];

  user: IUser;
  shipping?: IAddress;
  billing?: IAddress;
}

export interface IOrderProduct {
  created_at: string;
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  updated_at: string;
}

export interface IUser {
  id: number;
  name: string;
  email?: string;
  phone: string;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export interface ICoupon {
  id: number;
  name: string;
  code: string;
  discount: string;
  discount_type: number;
  start_date: string;
  end_date: string;
  minimum_order: string;
  maximum_discount: string;
  limit_per_user: number;
  description?: string;
  created_at?: string;
  updated_at?: string;
  resource_url?: string;
}

export interface GetOrder {
  id: number;
  order_serial_no: string;
  user_id: number;
  total_amount_price: string;
  total_currency_price: string;
  payment_status: number;
  status: number;
  status_name: string;
  order_items: number;
  order_products: OrderProduct[];
  order_datetime: string;
  user: UserData;
  shipping: ShippingAddress[];
}
