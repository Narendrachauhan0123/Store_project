"use client";
import {
  CategoryWiseProducts,
  DifferentProducts,
  PopularProduct,
} from "@interfaces/index";
import React, { useEffect, useState } from "react";
import Empty from "@components/Empty";
import { LANGUAGE, SORT_BY } from "@utils/constant";
import DropDown from "@components/DropDown";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Loader from "@components/loader";
import BookCard from "@components/cards/bookCard";
import Image from "next/image";
import { NoData } from "@Image/index";
import GlobalSection from "@components/globalSection";
import Pagination from "@components/pagination";

interface IData {
  category: any;
  wishlistData: PopularProduct[];
  handleProductByCategory: any;
}

const Category = ({
  category,
  wishlistData,
  handleProductByCategory,
}: IData) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<CategoryWiseProducts[]>([]);
  const [filteredData, setFilteredData] = useState<DifferentProducts>();

  const router = useRouter();
  const url = usePathname();
  const pathname = url?.split("/")[2];
  // console.log(pathname);
  const params = useSearchParams();
  const page = params.get("page");

  const [filter, setFilter] = useState(() => ({
    category: pathname || "Select Category",
    sortBy: SORT_BY[0]?.value,
    lang: "Select Language",
  }));

  useEffect(() => {
    setFilter((filter) => ({ ...filter, pathname }));
  }, [pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const handleLoadProduct = async () => {
    try {
      setIsLoading(true);
      const sortBy = SORT_BY.find((sort) => sort.name === filter.sortBy)?.value || filter.sortBy;
      setSortByValue(sortBy!);
      // console.log(filter.category, "category");
      // console.log(sortBy)
      const res = await handleProductByCategory(
        filter.category,
        sortBy,
        Number(page)
      );
      // console.log(res);
      setProducts(res.data);
      setFilteredData(res.data);
      setIsLoading(false);
    } catch (e) {
      console.log({ e });
      setIsLoading(false);
    }
  };
  useEffect(() => {
    handleLoadProduct();
  }, [pathname, page, filter.sortBy]);

  // console.log(pathname, "pathname");

  function getCategoryTitle() {
    return (
      category?.find((datum: any) => datum.slug == filter.category)?.name ||
      "All"
    );
  }

  function getSortByTitle() {
    return (
      SORT_BY?.find((datum: any) => datum.value == filter.sortBy)?.name ||
      "Latest"
    );
  }
  const [sortByValue, setSortByValue] = useState("newest");

  // console.log(products)
  // console.log(filteredData);
  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-12 ">
          <div className=" col-span-12 ">
            <div>
              <GlobalSection className="">
                <div>
                  <div className="relative lg:flex lg:justify-between ">
                    <h1 className=" text-lg font-semibold text-gray-800  sm:text-2xl ">
                      {/* Popular {getCategoryTitle()} Books */}
                      Explore {getCategoryTitle()} Books
                    </h1>
                    <div className="sm:flex justify-between mt-5 lg:mt-0">
                      {/* <div className="w-auto min-w-[10rem]">
                        <DropDown
                          title={filter.lang}
                          data={LANGUAGE}
                          onClickItem={(lang) => {
                            setFilter((filter) => ({
                              ...filter,
                              lang: lang.name,
                            }));
                          }}
                        />
                      </div> */}
                      <div className="w-auto lg:mx-5 sm:mt-0 mt-4 min-w-[15rem]">
                        {
                          <DropDown
                            title={getCategoryTitle()}
                            data={category || []}
                            onClickItem={(category) => {
                              setFilter((filter) => ({
                                ...filter,
                                category: category.slug,
                              }));
                              router.push("/shop/" + category.slug + `?page=1`);
                            }}
                          />
                        }
                      </div>

                      <div className="w-auto sm:mt-0 mt-4 min-w-[15rem]">
                        <DropDown
                          title={
                            <>
                              <b>Sort By :</b> {getSortByTitle()}
                            </>
                          }
                          data={SORT_BY}
                          onClickItem={(sort) => {
                            setFilter((filter) => ({
                              ...filter,
                              sortBy: sort.value,
                            }));
                          }}
                        />
                      </div>
                    </div>
                  </div>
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
                      {products?.map((book, index) => (
                        <BookCard
                          key={index}
                          bookTitle={book.name}
                          mrp_price={book.mrp_price}
                          selling_price={book.price}
                          book={book}
                          slug={book.slug}
                          id={book.id}
                          // rating={Number(book.review_average)}
                          apiData={wishlistData}
                          image={book.cover}
                        />
                      ))}
                    </div>
                  </Empty>
                </div>
              </GlobalSection>
              <div className="mt-10">
                {filteredData?.last_page! > 1 && (
                  <Pagination
                    pagingArray={filteredData?.links!}
                    currentPage={Number(page) || 1}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Category;
