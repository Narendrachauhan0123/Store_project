import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IProduct } from '@interfaces/Product';
import { QueryOptionsType } from '@interfaces/index';

export const fetchRelatedProducts = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(`${API_ENDPOINTS.PRODUCT}/${_params.slug}/relates`);
  return data;
};
export const useRelatedProductsQuery = (options: QueryOptionsType) => {
  return useQuery<IProduct[], Error>(
    [`${API_ENDPOINTS.PRODUCT}/${options.slug}/relates`, options],
    fetchRelatedProducts
  );
};
