import { IOrder } from '@interfaces/Order';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import http from '@api/http';

export const fetchOrder = async (_id: string) => {
  const { data } = await http.get(`${API_ENDPOINTS.ORDERS}/${_id}`);
  return data;
};
export const useOrderQuery = (id: string) => {
  return useQuery<IOrder, Error>([API_ENDPOINTS.ORDERS, id], () =>
    fetchOrder(id)
  );
};
