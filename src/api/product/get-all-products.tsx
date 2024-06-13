import { API_ENDPOINTS } from '@api/api-endpoints';
import http from '@api/http';
import { IDataList, IProduct } from '@interfaces/Product';
import { useQuery } from 'react-query';

interface IProductsPrams {
    brands?: string | undefined;
    categories?: string | undefined;
    page?: number| undefined;
    per_page? : number | undefined;
    sort_by? : "newest" | "price_low_to_high" | "price_high_to_low" | "top_rated",
}

export const fetchAllProducts = async ({ queryKey }: any) => {
    const [_key, _params] = queryKey;
    const { data } = await http.get(API_ENDPOINTS.PRODUCTS, {
        params: _params
    });
    
    return data as IDataList;
};

export const useAllProductsQuery = (options: IProductsPrams) => {
    return useQuery<IDataList, Error>(
        [API_ENDPOINTS.PRODUCTS, options],
        fetchAllProducts
    );
};
