export type IPinCodeList = IPinCode[]

export interface IPinCode {
  officeName: string
  pincode: number
  taluk: string
  districtName: string
  stateName: string
}

export type IAddress = Address[]

export interface Address {
  id: number
  user_id: number
  full_name: string
  email: string
  country_code: string
  phone: string
  country: string
  address: string
  state: string
  city: string
  pincode?: string
  created_at: string
  updated_at: string
  resource_url?: string
}

export interface IPostAddress{
  address: Address
  status: boolean
  message: string
}