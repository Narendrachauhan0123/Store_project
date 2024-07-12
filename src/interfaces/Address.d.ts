export type IPinCodeList = IPinCode[]

export interface IPinCode {
  officeName: string
  pincode: number
  taluk: string
  districtName: string
  stateName: string
}

export interface IAddress {
  id: number
  user_id: number
  full_name: string
  email: string
  country_code: string
  phone: string
  country: string
  address: string
  landmark:string
  state: string
  city: string
  pincode: string
}

export interface IPostAddress{
  address: Address
  status: boolean
  message: string
}

export type IPinCodeList = IPinCode[]

export interface IPinCode {
  officeName: string
  pincode: number
  taluk: string
  districtName: string
  stateName: string
}
