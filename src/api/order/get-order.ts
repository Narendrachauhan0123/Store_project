import { IOrder } from '@interfaces/Order';
import { http } from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';

export const fetchOrder = async (_id: string) => {
  const { data } = await http.get(`${API_ENDPOINTS.ORDER}/${_id}`);
  return data;
};
export const useOrderQuery = (id: string) => {
  return useQuery<IOrder, Error>([API_ENDPOINTS.ORDER, id], () =>
    fetchOrder(id)
  );
};
