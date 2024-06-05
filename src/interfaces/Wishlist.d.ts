import { IProduct } from "./Product"

export type IWishlists = IWishlist[]

export interface IWishlist {
  id: number
  product_id: number
  created_at: string
  product?: IProduct
}