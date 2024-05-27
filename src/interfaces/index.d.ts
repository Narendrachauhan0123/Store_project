export interface ICategory {
  data: CategoryData[];
}
export interface CategoryData {
  id: number;
  name: string;
  slug: string;
  description: string;
  parent_category?: string;
  status: number;
  parent_id?: number;
  thumb: string;
  cover: string;
}

export interface ISeeAllCategory {
  data: SeeAll;
}

export interface SeeAll {
  products: Product[];
  brands: Brand[];
  variations: Variations;
  max_price: number;
  current_page: number;
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Link[];
  next_page_url: any;
  path: string;
  per_page: number;
  prev_page_url: any;
  to: number;
  total: number;
}
export interface Product {
  id: number;
  name: string;
  short_description: any;
  buying_price: string;
  slug: string;
  currency_price: string;
  cover: string;
  flash_sale: boolean;
  is_offer: boolean;
  discounted_price: string;
  rating_star: any;
  rating_star_count: number;
  wishlist: boolean;
  mrp_price: any;
  selling_price: string;
  variation_price: string;
  discount: string;
  product_category: CategorySlug;
}

export interface CategorySlug {
  id: number;
  name: string;
  slug: string;
  cover: string;
  media: any[];
}

export interface Brand {
  id: number;
  name: string;
}

export interface Variations {
  id: number
  product_id: number
  product_attribute_id: number
  product_attribute_option_id: number
  price: string
  sku?: string
  parent_id?: number
  order: number
  creator_type: any
  creator_id: any
  editor_type: any
  editor_id: any
  created_at: string
  updated_at: string
  product_attribute: ProductAttribute
  product_attribute_option: ProductAttributeOption
}

export interface ProductAttribute {
  id: number
  name: string
  creator_type: any
  editor_type: any
}

export interface ProductAttributeOption {
  id: number
  name: string
  creator_type: any
  editor_type: any
}


export interface Link {
  url?: string;
  label: string;
  active: boolean;
}

export interface IAddress {
  data: Address[];
}

export interface Address {
  id: number;
  user_id: number;
  address_type: any;
  full_name: string;
  email: string;
  country_code: string;
  phone: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zip_code: string;
  latitude: any;
  longitude: any;
}

export interface IProfile {
  data: UpdateProfile;
}

export interface UpdateProfile {
  id: number;
  name: string;
  phone: string;
  email: string;
  username: string;
  balance: string;
  currency_balance: string;
  image: string;
  role_id: number;
  country_code: string;
  order: number;
  create_date: string;
  update_date: string;
}

export interface IWishlist {
  data: PopularProduct[];
}

export interface IPopularProducts {
  data: PopularProduct[];
}

export interface PopularProduct{
  id: number
  name: string
  short_description: any
  slug: string
  currency_price: string
  cover: any
  flash_sale: boolean
  is_offer: boolean
  offer_discount: number
  offer_discount_percentage: number
  discount: number
  review_average?: string
  rating_star?: string
  rating_star_count: number
  wishlist: boolean
  mrp_price: number
  reviews:Review[]
  taxes: Tax[]
  buying_price: string
  selling_price: any
  variation_price: string
  product_category?: ProductCategory
  variations: Variation[]
  total_tax: number
}

export interface IProductDetail {
  data: ProductDetail;
}

export interface ProductDetail {
  id: number
  name: string
  published_year: string
  publisher:{
    name:string
  }
  slug: string
  mrp_price: number
  buying_price: string
  variations: Variation[]
  product_details: IDetails[]
  specifications: any[]
  selling_price: string
  variation_price: string
  description: string
  offer_discount: number
  offer_discount_percentage: number
  discount: number
  flash_sale: boolean
  is_offer: boolean
  review_average: string
  rating_star: string
  total_tax: number
  rating_star_count: number
  image: any
  images: any[]
  taxes: Tax[]
  reviews: Review[]
  videos: any[]
  seo: Seo
  wishlist: boolean
  details: string
  shipping_and_return: any
  category_slug: string
  unit: string
  stock: number
  sku: string
  shipping: Shipping
}
export interface Seo {
  id: number
  product_id: number
  title: string
  description: string
  meta_keyword: string
  thumb: string
  cover: string
}

export interface IDetails {
  id: number
  product_length: string
  product_breadth: string
  product_height: string
  product_weight: string
  pac_length: string
  pac_breadth: string
  pac_height: string
  pac_weight: string
  hsn_code: string
  material: string
  age_group: string
  country_of_origin: string
}

export interface Tax {
  id: number;
  name: string;
  code: string;
  tax_rate: string;
  status: number;
  tax_amount: number;
}
export interface Review {
  id: number;
  user_id: number;
  name: string;
  product_id: number;
  star: number;
  review: string;
  images: any[];
  created_at: string;
}

export interface Shipping {
  shipping_type: number;
  shipping_cost: string;
  is_product_quantity_multiply: number;
}

export type ProductCategory = ProductCategoryData[];

export interface ProductCategoryData {
  id: number;
  name: string;
  slug: string;
  description: any;
  status: number;
  parent_id?: number;
  creator_type: any;
  creator_id: any;
  editor_type: any;
  editor_id: any;
  created_at: string;
  updated_at: string;
  cover: string;
  products: ProductData[];
  media: Medum[];
}

export interface ProductData {
  id: number;
  name?: string;
  cover?:string
  slug?: string;
  sku?: string;
  product_category_id?: number;
  product_brand_id?: number;
  barcode_id?: number;
  unit_id?: number;
  buying_price?: string;
  selling_price?: string;
  variation_price?: string;
  mrp_price?: string;
  status?: number;
  order?: number;Product
  can_purchasable?: number;
  show_stock_out?: number;
  maximum_purchase_quantity?: number;
  low_stock_quantity_warning?: number;
  weight?: string;
  refundable?: number;
  description?: string;
  shipping_and_return?: any;
  add_to_flash_sale?: number;
  discount?: string;
  offer_start_date?: any;
  offer_end_date?: any;
  shipping_type?: number;
  shipping_cost?: string;
  is_product_quantity_multiply?: number;
  creator_type?: any;
  creator_id?: any;
  editor_type?: any;
  editor_id?: any;
  deleted_at?: any;Product
  created_at?: string;
  updated_at?: string;
  short_description?:string;
  moq?:number;
  average_rating?:string;
  reviews?:Review[]
}

export interface Medum {
  id: number;
  model_type: string;
  model_id: number;
  uuid: string;
  collection_name: string;
  name: string;
  file_name: string;
  mime_type: string;
  disk: string;
  conversions_disk: string;
  size: number;
  manipulations: any[];
  custom_properties: any[];
  generated_conversions: GeneratedConversions;
  responsive_images: any[];
  order_column: number;
  created_at: string;
  updated_at: string;
  original_url: string;
  preview_url: string;
}

export interface GeneratedConversions {
  thumb: boolean;
  cover: boolean;
}

export interface ICart {
  id: number;
  product_type?: any;
  product_id?: number;
  customer_id?: number;
  quantity: number;
  created_at?: string;
  updated_at?: string;
  product?: Product;
}

export interface IPaymentOption {
  data: PaymentDetail[];
}

export interface PaymentDetail {
  id: number;
  name: string;
  slug: string;
  status: number;
  icon: string;
}

export interface City {
  id: number;
  name: string;
  state_id: number;
}

export interface ICoupon {
  data: Coupon[];
}

export interface Coupon {
  id: number;
  name: string;
  description: string;
  code: string;
  discount: string;
  flat_discount: string;
  convert_discount: number;
  currency_discount: string;
  discount_type: number;
  convert_start_date: string;
  convert_end_date: string;
  start_date: string;
  end_date: string;
  minimum_order: string;
  minimum_order_flat_amount: string;
  minimum_order_convert_amount: number;
  minimum_order_currency_amount: string;
  maximum_discount: string;
  maximum_flat_discount: string;
  maximum_convert_discount: number;
  maximum_currency_discount: string;
  limit_per_user: number;
  image: string;
}

export interface IRegister {
  status: boolean;
  message: string;
}

export interface ILogin {
  message: string;
  token: string;
  user: User;
  menu: any[];
  permission: Permission[];
  defaultPermission: DefaultPermission;
  errors: Error;
}

export interface Error {
  validation: string;
}

export interface User {
  id: number;
  name: string;
  phone: string;
  email: string;
  username: string;
  balance: string;
  currency_balance: string;
  image: string;
  role_id: number;
  country_code: string;
  order: number;
  create_date: string;
  update_date: string;
}
export interface Permission {
  id: number;
  title: string;
  name: string;
  url: string;
  access: boolean;
}

interface DefaultPermission {}

export interface RemoveWishlist {
  product_id: string;
  toggle: boolean;
}

export interface ISearch {
  data: CategoryWiseProducts[];
}

export interface ICategoryWiseProducts {
  data: DifferentProducts;
}

export interface DifferentProducts {
  products: CategoryWiseProducts[];
  brands: any[]
  variations: Variations
  max_price: number
  current_page: number
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: string
  path: string
  per_page: number
  prev_page_url: any
  to: number
  total: number
}

export interface CategoryWiseProducts {
  id: number;
  name: string;
  short_description: any;
  slug: string;
  currency_price: string;
  cover: any;
  flash_sale: boolean;
  is_offer: boolean
  offer_discount: number
  offer_discount_percentage: number
  review_average: any;
  rating_star: any;
  rating_star_count: number;
  wishlist: boolean;
  mrp_price: number;
  reviews: Review[]
  taxes: Tax[];
  buying_price: string;
  selling_price: string;
  variation_price: string;
  discount: string;
  product_category: CategorySlug;
  total_tax: number;
}

export interface IPlaceOrder {
  data: PlaceOrder;
}

export interface PlaceOrder {
  id: number;
  order_serial_no: string;
  user_id: number;
  subtotal_currency_price: string;
  tax_currency_price: string;
  discount_currency_price: string;
  total_currency_price: string;
  total_amount_price: string;
  shipping_charge_currency_price: string;
  order_type: number;
  order_date: string;
  order_time: string;
  order_datetime: string;
  payment_method: number;
  payment_method_name: string;
  payment_status: number;
  status: number;
  reason: any;
  source: number;
  active: number;
  return_and_refund: boolean;
  user: User;
  order_address?: OrderAddress[];
  outlet_address: any;
  order_products?: OrderProduct[];
}

export interface User {
  id: number;
  name: string;
  phone: string;
  email: string;
  username: string;
  balance: string;
  currency_balance: string;
  image: string;
  role_id: number;
  country_code: string;
  order: number;
  create_date: string;
  update_date: string;
}

export interface OrderAddress {
  id: number;
  user_id: number;
  address_type: number;
  full_name: string;
  email: string;
  country_code: string;
  phone: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zip_code: string;
  latitude: any;
  longitude: any;
}

export interface OrderProduct {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_image: string;
  product_slug: string;
  category_name: string;
  price: string;
  currency_price: string;
  quantity: number;
  order_quantity: number;
  discount: string;
  discount_currency_price: string;
  tax: string;
  tax_currency: string;
  subtotal: string;
  total: string;
  subtotal_currency_price: string;
  total_currency_price: string;
  status: number;
  variation_names: string;
  product_user_review: boolean;
  product_user_review_id: any;
  is_refundable: boolean;
  has_variation: boolean;
  variation_id: string;
}

export interface ICouponData {
  data: CouponData;
}

export interface CouponData {
  id: number;
  code: string;
  discount: number;
  flat_discount: string;
  convert_discount: number;
  currency_discount: string;
}

export interface IGetOrder {
  data: GetOrder[];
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

export interface OrderProduct {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_image: string;
  product_slug: string;
  category_name: string;
  short_description: string;
  description: string;
  price: string;
  currency_price: string;
  quantity: number;
  order_quantity: number;
  discount: string;
  discount_currency_price: string;
  tax: string;
  tax_currency: string;
  subtotal: string;
  total: string;
  subtotal_currency_price: string;
  total_currency_price: string;
  status: number;
  variation_names: string;
  product_user_review: boolean;
  product_user_review_id: any;
  is_refundable: boolean;
  has_variation: boolean;
  variation_id: string;
}

export interface UserData {
  id: number;
  name: string;
  phone: string;
  email: string;
  username: string;
  balance: string;
  currency_balance: string;
  image: string;
  role_id: number;
  country_code: string;
  order: number;
  create_date: string;
  update_date: string;
}

export interface ShippingAddress {
  id: number;
  order_id: number;
  country: string;
  state: string;
  city: string;
  address: string;
  zip_code: string;
}

export interface ILoginOtp{
  status:boolean
  message:string
}



export interface IHeader{
  id: number
  name: string
  slug: string
  description: any
  status: number
  parent_id: any
  creator_type: any
  creator_id: any
  editor_type: any
  editor_id: any
  created_at: string
  updated_at: string
  depth: number
  path: string
  children: Children[]
}

export interface Children {
  id: number
  name: string
  slug: string
  description: any
  status: number
  parent_id: number
  creator_type: any
  creator_id: any
  editor_type: any
  editor_id: any
  created_at: string
  updated_at: string
  depth: number
  path: string
}

export interface ITrendy{
  data:TrendyCollection[]
}

export interface TrendyCollection{
  id: number
  name: string
  slug: string
  status: number
  products: TrendyProducts[]
}

export interface TrendyProducts{
  id: number
  name: string
  short_description: any
  slug: string
  currency_price: string
  cover: any
  flash_sale: boolean
  is_offer: boolean
  offer_discount: number
  offer_discount_percentage: number
  discount: number
  review_average: any
  rating_star: any
  rating_star_count: number
  wishlist: boolean
  mrp_price: number
  reviews: any[]
  taxes: Tax[]
  buying_price: any
  selling_price: number
  variation_price: string
  product_category: any
  variations: Variation[]
  total_tax: number
}

export interface IPromotion{
  data:Promotion[]
}

export interface Promotion {
  id: number
  name: string
  slug: string
  type: number
  status: number
  cover: string
  preview: string
}

export interface IBanner {
  data: Banner[]
}

export interface Banner {
  id: number
  title: string
  description: string
  status: number
  image: string
  link: any
}


export interface IPromotionData{
  data: PromotionData[]
  links: Links
  meta: Meta
}

export interface PromotionData {
  id: number
  name: string
  short_description: string
  slug: string
  currency_price: string
  cover: string
  flash_sale: boolean
  is_offer: boolean
  offer_discount: number
  offer_discount_percentage: number
  discount: number
  review_average: any
  rating_star: any
  rating_star_count: number
  wishlist: boolean
  mrp_price: number
  reviews: any[]
  taxes: Tax[]
  buying_price: string
  selling_price: string
  variation_price: string
  product_category: ProductCategory
  variations: any[]
  total_tax: number
}

export interface Links {
  first: string
  last: string
  prev: any
  next: any
}

export interface Meta {
  current_page: number
  from: number
  last_page: number
  links: Link[]
  path: string
  per_page: number
  to: number
  total: number
}



