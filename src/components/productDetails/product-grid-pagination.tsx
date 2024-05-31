"use client";

import { NoData } from '@Image/index';
import Empty from '@components/Empty';
import BookCard from '@components/cards/bookCard';
import Loader from '@components/loader';
import Image from 'next/image';
import { IProduct } from '@interfaces/Product';

interface IProps {
    brands?: string;
    categories?: string;
    page?: number;
    per_page?: number;
    sort_by?: "newest" | "price_low_to_high" | "price_high_to_low" | "top_rated";
    products?: IProduct[];
    isLoading: boolean;
}

const ProductGridPagination = ({ products, isLoading }: IProps) => {
    return (
        <>
            {isLoading ? (
                <Loader />
            ) : (
                <Empty
                    isEmpty={products?.length === 0}
                    EmptyComponent={
                        <div className="mx-40 my-20">
                            <div>
                                <Image
                                    src={NoData}
                                    width={384}
                                    height={384}
                                    alt="No Book Available"
                                />
                            </div>
                            <div className="ml-10">
                                <h1 className="text-2xl font-bold">
                                    No Books Available
                                </h1>
                                <div className="mt-2 text-gray-500">
                                    <p>No books Available in selected Category</p>
                                </div>
                            </div>
                        </div>
                    }
                >
                    <div className=" mt-8 w-full grid grid-cols-2 gap-x-4  sm:gap-x-14 gap-y-8 md:gap-y-14 lg:gap-y-20 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 ">
                        {products?.map(product => (
                            <BookCard
                                key={product.id}
                                bookTitle={product.name}
                                mrp_price={product.mrp_price}
                                selling_price={product.price}
                                book={product}
                                slug={product.slug}
                                id={product.id}
                                apiData={[]}
                                image={product.cover}
                            />
                        ))}
                    </div>
                </Empty>
            )}
        </>
    );
}

export default ProductGridPagination;
