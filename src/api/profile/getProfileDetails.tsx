import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { IProfile } from '@interfaces/index';

const fetchProfileData = async () => {
  const { data } = await http.get(API_ENDPOINTS.PROFILE);
  return data;
};

export const useProfileDataQuery = () => {
  return useQuery<IProfile, Error>(
    [`${API_ENDPOINTS.PROFILE}`],
    fetchProfileData
  );
};