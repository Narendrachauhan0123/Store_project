import { STATIC_END_POINT } from "@utils/baseUrl";

export const API_ENDPOINTS = {
  LOGIN: '/login',
  USER: '/user',
  SEND_OTP: '/send-otp',
  REGISTER: '/signup',
  LOGOUT: '/logout',
  FORGET_PASSWORD: '/auth/forgot-password',
  BRANDS: '/brands',
  PRODUCTS: '/category-wise-products',
  PRODUCT: '/products',
  PRODUCT_REVIEW: '/product-review',
  PROFILE:'/profile',
  SECTIONS: '/sections',
  SLIDERS: '/sliders',
  CATEGORIES: '/categories',
  TREE: '/tree',

  // wishlist
  WISHLIST:'/wishlist',
  WISHLIST_WITH_PRODUCT:'/wishlist?with_product=1',
  ADD_TO_WISHLIST:'/wishlist/toggle',
  OFFERS:'/offer-products',
  
  //order
  ORDERS: '/orders',
  ORDER_STATUS: '/orders',

  ADDRESS: '/address',
  SEARCH: '/search',
  PROMOTIONS: '/promotions',
  COUPONS: '/coupons',

  //static json APIs
  PINCODE: STATIC_END_POINT + '/api/pincodes.json',
};
