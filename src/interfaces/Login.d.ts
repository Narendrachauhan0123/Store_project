export interface IOtpLogin{
    status:boolean;
    message:string;
}

export interface ILogin{
    status: boolean
    message: string
    token: string
    user: User
}

export interface User {
    id: number
    name: string
    email: any
    phone: string
    email_verified_at: any
    phone_verified_at: any
    status: number
    country_code: string
    created_at: string
    updated_at: string
  }
  