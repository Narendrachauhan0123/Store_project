export interface IOrder {
    user_id: number
    status: number
    payment_status: number
    order_datetime: string
    shipping_id: number
    billing_id: number
    order_type: number
    tax: string
    discount: string
    subtotal: string
    total: string
    updated_at: string
    created_at: string
    id: number
    s_no: string
    gatway_id: string
    user: IUser
  }
  
  export interface IUser {
    id: number
    name: string
    email: string
    phone: string
  }

  export interface ICoupon{
      id: number
      name: string
      code: string
      discount: string
      discount_type: number
      start_date: string
      end_date: string
      minimum_order: string
      maximum_discount: string
      limit_per_user: number
      description?: string
      created_at?: string
      updated_at?: string
      resource_url?: string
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