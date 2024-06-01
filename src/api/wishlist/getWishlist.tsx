import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { Wishlist } from '@interfaces/Wishlist';

const fetchWishlistData = async () => {
  const { data } = await http.get(API_ENDPOINTS.WISHLIST);
  return data;
};

export const useWishlistDataQuery = () => {
  return useQuery<Wishlist, Error>(
    [`${API_ENDPOINTS.WISHLIST}`],
    fetchWishlistData
  );
};