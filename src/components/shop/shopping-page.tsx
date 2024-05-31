"use client";

import { useCategoriesQuery } from '@api/category/get-all-categories';
import { useAllProductsQuery } from '@api/product/get-all-products';
import DropDown from '@components/DropDown';
import GlobalSection from '@components/globalSection';
import { SORT_BY } from '@utils/constant';
import { useState } from 'react';
import { useSearchParams } from "next/navigation";
import { ILink } from '@interfaces/Product';
import Pagination from "@components/pagination";
import Breadcrumbs from '@components/breadcrumb';
import ProductGridPagination from '@components/productDetails/product-grid-pagination';

export default function ShoppingPage() {
    const searchParams = useSearchParams();
    const { categories, brands, }: any = searchParams;
    const [selectedPage, setSelectedPage] = useState(1);
    const [sortBy, setSortBy] = useState("newest" as "newest" | "price_low_to_high" | "price_high_to_low" | "top_rated")
    const { data: all_categories } = useCategoriesQuery();
    const { data: productList, isLoading } = useAllProductsQuery({
        "brands": brands,
        "categories": categories,
        "page": selectedPage,
        "per_page": 20,
        "sort_by": sortBy
    });

    const handleFilter = (type: string, value: string) => {

    }

    return (
        <div className="mx-3 lg:mx-auto">
            <div className="mb-10 mt-8">
                <Breadcrumbs currentPageTitle={"Shop"} />
            </div>

            <div className="mb-20">
                <div className="grid grid-cols-12 ">
                    <div className=" col-span-12 ">
                        <div>
                            <GlobalSection className="">
                                <div>
                                    <div className="relative lg:flex lg:justify-between ">
                                        <h1 className=" text-lg font-semibold text-gray-800  sm:text-2xl ">
                                            Explore All Products ({productList?.data?.length || 0} Products Found)
                                        </h1>
                                        <div className="sm:flex justify-between mt-5 lg:mt-0">
                                            <div className="w-auto lg:mx-5 sm:mt-0 mt-4 min-w-[15rem]">
                                                <DropDown
                                                    title={"Title here"}
                                                    data={all_categories || []}
                                                    onClickItem={function (slug: any): void {
                                                        throw new Error('Function not implemented.');
                                                    }}
                                                />
                                            </div>

                                            <div className="w-auto sm:mt-0 mt-4 min-w-[15rem]">
                                                <DropDown
                                                    title={<>
                                                        <b>Sort By :</b>
                                                    </>}
                                                    data={SORT_BY}
                                                    onClickItem={function (slug: any): void {
                                                        throw new Error('Function not implemented.');
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <ProductGridPagination
                                        isLoading={isLoading}
                                        products={productList?.data}
                                    />
                                </div>
                            </GlobalSection>

                            <PaginationList
                                page={selectedPage}
                                links={productList?.links}
                                last_page={productList?.last_page}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


const PaginationList = ({ last_page = 1, links, page = 1 }: {
    last_page?: number;
    links?: ILink | undefined;
    page: number;
}) => {
    if (!links) return <></>;
    if (last_page < 2) return <></>;
    return (
        <div className="mt-10">
            <Pagination
                pagingArray={links!}
                currentPage={Number(page) || 1}
            />
        </div>
    )
}
