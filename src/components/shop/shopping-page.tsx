"use client";

import { useCategoriesQuery } from "@api/category/get-all-categories";
import { useAllProductsQuery } from "@api/product/get-all-products";
import DropDown from "@components/DropDown";
import GlobalSection from "@components/globalSection";
import { SORT_BY } from "@utils/constant";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ILink, IProduct } from "@interfaces/Product";
import Pagination from "@components/pagination";
import Breadcrumbs from "@components/breadcrumb";
import ProductGridPagination from "@components/productDetails/product-grid-pagination";

export default function ShoppingPage({ params, searchParams: x }: any) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categories = searchParams.get("categories");
  const initialSortBy = searchParams.get("sort_by") || "newest";

  // const brands: any = searchParams;
  const [sortBy, setSortBy] = useState(
    "newest" as
      | "newest"
      | "price_low_to_high"
      | "price_high_to_low"
      | "top_rated"
  );
  const { data: all_categories } = useCategoriesQuery();
  const { data: productList, isLoading } = useAllProductsQuery({
    // brands: brands,
    categories: categories!,
    page: Number(x?.page) || 1,
    per_page: 50,
    sort_by: sortBy,
  });

  const handleFilter = (type: string, value: string) => {};

  const [categoryId, setCategoryId] = useState<number>();

  useEffect(() => {
    setCategoryId(
      all_categories?.find((category) => category.slug === categories)?.id
    );
  }, [categories, all_categories]);

  const [categoryData, setCategoryData] = useState<IProduct[]>([]);

  useEffect(() => {
    if (productList?.data) {
      setCategoryData(productList.data);
    }
  }, [productList?.data]);

  useEffect(() => {
    if (categoryId !== null) {
      setCategoryData(
        productList?.data.filter((datum) => datum.category_id === categoryId) ||
          []
      );
    }
  }, [categoryId, productList?.data]);

  function getCategoryTitle() {
    return (
      all_categories?.find((datum: any) => datum.id == categoryId)!?.name ||
      "All Books"
    );
  }

  const [sortByValue, setSortByValue] = useState("newest");
  function getSortByTitle() {
    return (
      SORT_BY?.find((datum: any) => datum.value == sortByValue)?.name ||
      "Latest"
    );
  }

  console.log(productList)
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
                      Explore All Products ({productList?.data?.length || 0}{" "}
                      Products Found)
                    </h1>
                    <div className="sm:flex justify-between mt-5 lg:mt-0">
                      <div className="w-auto lg:mx-5 sm:mt-0 mt-4 min-w-[15rem]">
                        <DropDown
                          title={getCategoryTitle()}
                          data={all_categories || []}
                          onClickItem={(selectedCategory) => {
                            setCategoryId(selectedCategory.id);
                            router.push(
                              selectedCategory.slug == "all-books"
                                ? `products?categories=&sort_by=${sortBy}`
                                : `products?categories=${selectedCategory.slug}&sort_by=${sortBy}`
                            );
                          }}
                        />
                      </div>

                      <div className="w-auto sm:mt-0 mt-4 min-w-[15rem]">
                        <DropDown
                          title={
                            <>
                              <b>Sort By : {getSortByTitle()}</b>
                            </>
                          }
                          data={SORT_BY}
                          onClickItem={(selectedValue) => {
                            setSortByValue(selectedValue.value);
                            setSortBy(selectedValue.value);
                            router.push(
                              categories == null
                                ? `products?categories=&sort_by=${selectedValue.value}`
                                : `products?categories=${categories}&sort_by=${selectedValue.value}`
                            );
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <ProductGridPagination
                    isLoading={isLoading}
                    products={categories ? categoryData : productList?.data}
                  />
                </div>
              </GlobalSection>

              <PaginationList
                page={Number(x?.page) || 1}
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

const PaginationList = ({
  last_page = 1,
  links,
  page = 1,
}: {
  last_page?: number;
  links?: ILink[] | undefined;
  page: number;
}) => {
  if (!links) return <></>;
  if (last_page < 2) return <></>;
  return (
    <div className="mt-10">
      <Pagination pagingArray={links!} currentPage={Number(page) || 1} />
    </div>
  );
};
