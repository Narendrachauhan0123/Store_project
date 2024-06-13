'use client';
import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IPromotionSlug } from '@interfaces/Promotion';

export const fetchPromotionSlug = async (_slug: string) => {
  const { data } = await http.get(`${API_ENDPOINTS.PROMOTIONS}/${_slug}`);
  return data;
};
export const usePromotionSlugQuery = (slug: string) => {
  return useQuery<IPromotionSlug, Error>(
    [API_ENDPOINTS.PROMOTIONS, slug], 
    () => fetchPromotionSlug(slug)
  );
};
