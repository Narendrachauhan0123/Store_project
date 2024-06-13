'use client';
import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IPromotion } from '@interfaces/Promotion';

export const fetchAllPromotion = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(`${API_ENDPOINTS.PROMOTIONS}`);
  return data as IPromotion[];
};

export const useAllPromotionProductsQuery = () => {
  return useQuery<IPromotion[], Error>(
    [`${API_ENDPOINTS.PROMOTIONS}`],
    fetchAllPromotion
  );
};
