'use client';

import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { ICoupon } from '@interfaces/Order';

export const fetchAllCoupons = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(`${API_ENDPOINTS.COUPONS}`);
  return data as ICoupon[];
};

export const useAllCouponsQuery = () => {
  return useQuery<ICoupon[], Error>(
    [`${API_ENDPOINTS.COUPONS}`],
    fetchAllCoupons
  );
};
