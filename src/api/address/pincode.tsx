import { API_ENDPOINTS } from '@api/api-endpoints';
import http from '@api/http';
import { IPinCodeList } from '@interfaces/Address';
import { useQuery } from 'react-query';

const fetchPinCode = async () => {
  const { data } = await http.get(API_ENDPOINTS.PINCODE);
  return data;
};

const usePinCodeQuery = () => {
  return useQuery<IPinCodeList, Error>([API_ENDPOINTS.PINCODE], fetchPinCode);
};

export { usePinCodeQuery, fetchPinCode };
