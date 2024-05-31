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