import { IOrderList } from '@interfaces/Order';
import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';

export const fetchOrders = async () => {
  const {data} = await http.get(API_ENDPOINTS.ORDERS);
  return data;
};

export const useOrdersQuery = () => {
  return useQuery<IOrderList, Error>(
    [API_ENDPOINTS.ORDERS],
    fetchOrders
  );
};