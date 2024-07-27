import { IAddress } from "./Address";
import { IProduct } from "./Product";

export interface IOrder {
  id: number
  s_no: any
  gatway_id: any
  user_id: number
  user?: IUser
  billing_id: number
  subtotal: string
  tax: string
  discount: string
  shipping_charge: string
  total: string
  order_type: number
  order_datetime: string
  payment_method: number
  payment_status: number
  payment_tid: any
  status: number
  created_at: string
  shipping_address: IShippingAddress
  order_items: IOrderItem[]
}

export interface IShippingAddress {
  full_name: string
  email: any
  country_code: string
  phone: string
  country: string
  address: string
  state: string
  city: string
  pincode: string
}

export interface IOrderItem {
  cover:string
  mrp_price:string
  name:string
  price:string
  slug:string
  product_id: number
  quantity: number
}

export interface IOrderProduct {
  created_at: string;
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  updated_at?: string;
}

export interface IUser {
  id: number;
  name: string;
  email?: string;
  phone: string;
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