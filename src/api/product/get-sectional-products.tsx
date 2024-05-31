'use client';
import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { ISection } from '@interfaces/Product';

export const fetchSectionalProducts = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(`${API_ENDPOINTS.SECTIONS}`);
  return data as ISection[];
};

export const useSectionalProductsQuery = () => {
  return useQuery<ISection[], Error>(
    [`${API_ENDPOINTS.SECTIONS}`],
    fetchSectionalProducts
  );
};
