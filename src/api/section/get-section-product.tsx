'use client';

import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { ISectionProducts } from '@interfaces/Product';
import { QueryOptionsType } from '@interfaces/index';

export const fetchSectionalDetail = async ({ queryKey }: any) => {
  const [_key, _params] = queryKey;
  const { data } = await http.get(`${API_ENDPOINTS.SECTIONS}/${_params.slug}`);

  return data as ISectionProducts[];
};

export const useSectionalDetailQuery = (options: QueryOptionsType) => {
  return useQuery<ISectionProducts[], Error>(
    [`${API_ENDPOINTS.SECTIONS}/${options?.slug}`, options],
    fetchSectionalDetail
  );
};
