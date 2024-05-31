import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { ICategory } from '@interfaces/index';

export const fetchCategories = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const {data} = await http.get(API_ENDPOINTS.CATEGORIES);
  return data;
};

export const useCategoriesQuery = () => {
  return useQuery<ICategory[], Error>(
    [API_ENDPOINTS.CATEGORIES],
    fetchCategories
  );
};
