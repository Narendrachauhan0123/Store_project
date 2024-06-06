import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IProduct } from '@interfaces/Product';


const fetchOffers = async () => {
  const { data } = await http.get(API_ENDPOINTS.OFFERS);
  return data;
};

const useGetOffersQuery = () => {
  return useQuery<IProduct[], Error>([API_ENDPOINTS.OFFERS], fetchOffers);
};

export { useGetOffersQuery, fetchOffers };
