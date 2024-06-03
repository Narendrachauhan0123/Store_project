export type IWishlist = Wishlist[]

export interface Wishlist {
  id: number
  user_id: number
  product_id: number
  created_at: string
  updated_at: string
  products: Products
}

export interface Products {
  id: number
  name: string
  slug: string
  sku: string
  short_desc: string
  category_id: number
  brand_id: number
  price: string
  mrp_price: string
  order: number
  show_stock_out: number
  refundable: number
  mpq: number
  lsqw: number
  shipping_cost: string
  max_quantity: number
  min_quantity: number
  tax: number
  age_group: number
  status: number
  deleted_at?: any
  created_at?: string
  updated_at?: string
  resource_url?: string
  cover: string
  media?: Medum[]
}

export interface Medum {
  id: number
  model_type: string
  model_id: number
  uuid: string
  collection_name: string
  name: string
  file_name: string
  mime_type: string
  disk: string
  conversions_disk: string
  size: number
  manipulations: any[]
  custom_properties: any[]
  generated_conversions: GeneratedConversions
  responsive_images: any[]
  order_column: number
  created_at: string
  updated_at: string
  original_url: string
  preview_url: string
}

export interface GeneratedConversions {
  cover: boolean
  thumb: boolean
  preview: boolean
}
