"use client";

import http from '@api/http';
import { API_ENDPOINTS } from '@api/api-endpoints';
import { useQuery } from 'react-query';
import { ISlider } from '@interfaces/index';


const fetchSliders = async () => {
  const { data } = await http.get(API_ENDPOINTS.SLIDERS);
  return data;
};

export const useSlidersQuery = () => {
  return useQuery<ISlider[], Error>(
    [`${API_ENDPOINTS.SLIDERS}`],
    fetchSliders
  );
};
