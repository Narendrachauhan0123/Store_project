import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IProduct } from '@interfaces/Product';

export const fetchProduct = async (_slug: string) => {
  const { data } = await http.get(`${API_ENDPOINTS.PRODUCT}/${_slug}`);
  return data;
};
export const useProductQuery = (slug: string) => {
  return useQuery<IProduct, Error>(
    [API_ENDPOINTS.PRODUCT, slug], 
    () => fetchProduct(slug)
  );
};
