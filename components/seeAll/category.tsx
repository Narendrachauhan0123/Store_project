"use client";
import CustomCard from "components/CustomCard";
import { CategoryWiseProducts, ICategoryWiseProducts } from "interfaces";
import React, { useEffect, useState } from "react";
import Empty from "components/Empty";
import { LANGUAGE, SORT_BY } from "utils/constant";
import DropDown from "components/DropDown";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Loader from "components/loader";

const Category = ({ category, wishlistData, handleProductByCategory }: any) => {
  const [isLoading, setIsLoading] = useState(true)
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

  const handleLoadProduct = async () => {
    try {
      // const res = await api.post<ICategoryWiseProducts>(
      //   `frontend/product/category-wise-products?category=${filter.category}`,
      //   {
      //     sort_by: filter.sortBy,
      //   }
      // );
      setIsLoading(true)
      const sortBy = SORT_BY.find((sort)=>sort.name === filter.sortBy)?.value
      console.log(sortBy)
      const res = await handleProductByCategory(filter.category, sortBy)
      console.log(res)
      setProducts(res.data.products);
      setIsLoading(false)
    } catch (e) {
      console.log({ e });
      setIsLoading(false)
    }
  };
  // console.log({products})
  useEffect(() => {
    handleLoadProduct();
  }, [pathname, filter.lang, filter.sortBy]);

  function getCategoryTitle() {
    return category?.find((datum: any) => datum.slug == filter.category)?.name || "Select Category";
  }



  return (
    <>

      {isLoading ?
        <Loader /> :
        <div className="grid grid-cols-10">
          <div className=" col-span-10 lg:col-span-2  xl:col-span-2">
            <div className="sm:flex sm:justify-between lg:block xl:block">
              <div className="w-auto">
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

              <div className="mt-5 sm:mt-0 sm:w-auto md:ml-7 lg:ml-0 lg:mt-5">
                <DropDown
                  title={filter.lang}
                  data={LANGUAGE}
                  onClickItem={(lang) => { setFilter((filter) => ({ ...filter, lang: lang.name })) }
                  }
                />
              </div>

              <div className="mt-5 sm:mt-0 sm:w-auto md:ml-7 md:block lg:ml-0   lg:hidden">
                <DropDown
                  title={
                    <>
                      <b>Sort By :</b> {filter.sortBy}
                    </>
                  }
                  data={SORT_BY}
                  onClickItem={(sort) =>
                    setFilter((filter) => ({ ...filter, sortBy: sort.name }))
                  }
                />
              </div>
            </div>
          </div>

          <div className=" col-span-10 mt-8 lg:col-span-8 lg:ml-5 lg:mt-0 xl:col-span-8">

            <Empty
              isEmpty={products.length === 0}
              EmptyComponent={
                <div className="m-40">
                  <div>
                    <img src="images/no-data.png" className="sm:h-96 sm:w-96 " />
                  </div>
                  <div className="ml-10">
                    <h1 className="text-2xl font-bold">No Books Available</h1>
                    <div className="mt-2 text-gray-500">
                      <p>No books Available in selected Category</p>
                    </div>
                  </div>
                </div>
              }
            >
              <div>
                <div className="relative lg:flex lg:justify-between ">
                  <h1 className=" text-lg font-bold text-gray-800  sm:text-2xl ">
                    Popular {getCategoryTitle()}
                  </h1>
                  <div className="hidden lg:block lg:w-4/12 xl:w-3/12 2xl:w-2/12">
                    <DropDown
                      title={
                        <>
                          <b>Sort By : </b> {filter.sortBy}
                        </>
                      }
                      data={SORT_BY}
                      onClickItem={(sort) =>
                        setFilter((filter) => ({ ...filter, sortBy: sort.name }))
                      }
                    />
                  </div>
                </div>

                <div className="mb-72 mt-5 grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
                  {products?.map((book, index) => (
                    <Link key={index} href={`${book.slug}/product-detail?id=${book.id}`}>
                      <CustomCard
                        key={index}
                        type="book"
                        category={true}
                        book={book}
                        quantity={1}
                        backgroundColor="bg-white"
                        borderStyles={{
                          className:
                            "border hover:shadow-xl md:rounded-2xl rounded-3xl",
                        }}
                        buttonStyles={{
                          className:
                            "mx-auto  mt-4 w-11/12 md:mt-0 md:w-full lg:mx-auto  lg:mt-4 lg:w-11/12 xl:mt-0 xl:w-full ",
                        }}
                        wishlistData={wishlistData}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </Empty>

          </div>
        </div>
      }
    </>
  );
};

export default Category;
