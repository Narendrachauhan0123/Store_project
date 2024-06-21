import { ICategory } from "."

export interface ISection {
  id: number
  name: string
  slug: string
  products: IProduct[]
}
export interface IDataList {
    current_page: number
    data: IProduct[]
    first_page_url: string
    from: number
    last_page: number
    last_page_url: string
    links: ILink[]
    next_page_url: any
    path: string
    per_page: number
    prev_page_url: any
    to: number
    total: number
  }
  
  export interface IProduct {
    id: number
    name: string
    slug: string
    sku: string
    short_desc?: string
    category_id: number
    brand_id: number
    price: number
    mrp_price: number
    status: number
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
    rating_star: any
    rating_star_count: number
    cover: string;
    thumb?: string;
    stock?: number;
    unit?: number;
    images?:Array<string>;
    brand?:string;
    weight?:number;
    detail?:IDetail;
    reviews?: any[];
    category?: ICategory;
    review_average?: string,
  }
  
  export interface ILink {
    url?: string
    label: string
    active: boolean
  }
  
  export interface IDetail {
    id: number
    product_id: number
    product_length: any
    product_breadth: any
    product_height: any
    product_weight: any
    pac_length: any
    pac_breadth: any
    pac_height: any
    pac_weight: any
    hsn_code: any
    material: any
    age_group: any
    country_of_origin: string
    specification: any
    description: string
    video_url?: string
    pdf_url?: string
  }
  