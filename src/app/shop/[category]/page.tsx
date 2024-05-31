import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { getCategories, getPopularProducts, getWishlistData } from "@app/page";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import RecentlyViewed from "@components/productDetails/recentlyViewed";
import Category from "@components/seeAll/category";
import {
  DifferentProducts,
  ICategory,
  ICategoryWiseProducts,
  IWishlist,
} from "@interfaces/index";

export async function generateMetadata({ params }: any) {
  const categoryName = params.category
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (char: any) => char.toUpperCase());
  const categoryToLowercase = params.category
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (char: any) => char.toLowerCase());
  return {
    title: `Buy Top-Rated Books for ${categoryName}`,
    description: `Buy top rated books for ${categoryName}. Get the best study guides and master your preparation. Shop Now for Success!`,
    keywords: `buy online books, purchase book online for ${categoryToLowercase}, buy ${categoryToLowercase} online, ${categoryToLowercase} books, online books for ${categoryToLowercase}`,
    alternates: {
      canonical: `/shop/${params.category}`,
    },
  };
}

export default async function Page({
  params,
  searchParams,
}: {
  params: { category: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const [categoryProduct] = await getCategories();
  const [wishlistData] = await getWishlistData();
  const [popularProducts] = await getPopularProducts();

  const handleProductByCategory = async (
    category: string,
    sort_by: string,
    page: number
  ) => {
    "use server";
    // console.log({category})
    // console.log({sort_by})
    // console.log({page})
    try {
      const [res] = await privateApi<DifferentProducts>(
        `/category-wise-products?categories=${category}&sortBy=${sort_by}&page=${page}`, {
          method:"GET"
        }
      );
      console.log(res.data.length, "res");
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mx-3 lg:mx-auto">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle={params.category} />
      </div>

      <div className="mb-20">
        <Category
          handleProductByCategory={handleProductByCategory}
          category={categoryProduct}
          wishlistData={wishlistData ? wishlistData : []}
        />
      </div>
    </div>
  );
}
