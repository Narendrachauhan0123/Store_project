import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IProduct } from '@interfaces/Product';
import { QueryOptionsType } from '@interfaces/index';

export const fetchWishlistProducts = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(API_ENDPOINTS.WISHLIST);
  return data;
};
export const useWishlistProductsQuery = (options: QueryOptionsType) => {
  return useQuery<IProduct[], Error>(
    [API_ENDPOINTS.WISHLIST, options],
    fetchWishlistProducts
  );
};
