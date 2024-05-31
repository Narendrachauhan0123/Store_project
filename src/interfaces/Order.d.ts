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