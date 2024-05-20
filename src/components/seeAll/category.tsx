"use client";
import { CategoryWiseProducts, PopularProduct } from "@interfaces/index";
import React, { useEffect, useState } from "react";
import Empty from "@components/Empty";
import { LANGUAGE, SORT_BY } from "@utils/constant";
import DropDown from "@components/DropDown";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Loader from "@components/loader";
import BookCard from "@components/cards/bookCard";
import Image from "next/image";
import { NoData } from "@Image/index";
import GlobalSection from "@components/globalSection";

interface IData {
  category: any;
  wishlistData: PopularProduct[];
}

const Category = ({ category, wishlistData, handleProductByCategory }: any) => {
  useEffect(() => {
    window.scrollTo({
      top:0,
      behavior: "smooth",
    });
  }, []);

  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<CategoryWiseProducts[]>([]);

  const router = useRouter();
  const url = usePathname();
  const pathname = url?.split("/")[1];

  const [filter, setFilter] = useState(() => ({
    category: pathname || "Select Category",
    sortBy: SORT_BY[0]?.name,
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
      const sortBy = SORT_BY.find((sort) => sort.name === filter.sortBy)?.value;
      const res = await handleProductByCategory(filter.category, sortBy);

      setProducts(res.data.products);
      setIsLoading(false);
    } catch (e) {
      console.log({ e });
      setIsLoading(false);
    }
  };
  useEffect(() => {
    handleLoadProduct();
  }, [pathname, SORT_BY]);

  // console.log(pathname, "pathname");

  function getCategoryTitle() {
    return (
      category?.find((datum: any) => datum.slug == filter.category)?.name ||
      "Select Category"
    );
  }

  // console.log(products);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-12 ">
          <div className=" col-span-12 ">
            <GlobalSection className="">
              <div>
                <div className="relative lg:flex lg:justify-between ">
                  <h1 className=" text-lg font-semibold text-gray-800  sm:text-2xl ">
                    Popular {getCategoryTitle()} Books
                  </h1>
                  <div className="sm:flex justify-between mt-5 lg:mt-0">
                    <div className="w-auto min-w-[10rem]">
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
                    </div>
                    <div className="w-auto sm:mx-5 sm:mt-0 mt-4 min-w-[10rem]">
                      {
                        <DropDown
                          title={getCategoryTitle()}
                          data={category || []}
                          onClickItem={(category) => {
                            setFilter((filter) => ({
                              ...filter,
                              category: category.slug,
                            }));
                            router.push(category.slug);
                          }}
                        />
                      }
                    </div>

                    <div className="w-auto sm:mt-0 mt-4">
                      <DropDown
                        title={
                          <>
                            <b>Sort By :</b> {filter.sortBy}
                          </>
                        }
                        data={SORT_BY}
                        onClickItem={(sort) =>
                          setFilter((filter) => ({
                            ...filter,
                            sortBy: sort.name,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
                <Empty
                  isEmpty={products.length === 0}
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
                  <div className=" mt-8 w-full  grid grid-cols-2 gap-x-4 sm:gap-x-14 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 ">
                    {products?.map((book, index) => (
                      <BookCard
                        key={index}
                        bookTitle={book.name}
                        mrp_price={book.mrp_price}
                        selling_price={book.selling_price}
                        book={book}
                        slug={book.slug}
                        id={book.id}
                        rating={Number(book.review_average)}
                        apiData={wishlistData}
                      />
                    ))}
                  </div>
                </Empty>
              </div>
            </GlobalSection>
          </div>
        </div>
      )}
    </>
  );
};

export default Category;
