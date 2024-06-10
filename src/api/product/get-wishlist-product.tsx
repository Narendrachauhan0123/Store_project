import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { QueryOptionsType } from '@interfaces/index';
import { IWishlist } from '@interfaces/Wishlist';

export const fetchWishlistProducts = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(API_ENDPOINTS.WISHLIST_WITH_PRODUCT);
  return data;
};
export const useWishlistProductsQuery = () => {
  return useQuery<IWishlist[], Error>(
    [API_ENDPOINTS.WISHLIST_WITH_PRODUCT],
    fetchWishlistProducts
  );
};
