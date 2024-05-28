import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import RecentlyViewed from "@components/productDetails/recentlyViewed";
import Category from "@components/seeAll/category";
import { ICategory, ICategoryWiseProducts, IPopularProducts, IWishlist } from "@interfaces/index";

export async function generateMetadata({ params }: any) {
  const categoryName = params.category?.replace(/-/g, " ").replace(/\b\w/g, (char:any) => char.toUpperCase())
  const categoryToLowercase = params.category?.replace(/-/g, " ").replace(/\b\w/g, (char:any) => char.toLowerCase())
  return {
    title: `Buy Top-Rated Books for ${categoryName}`,
    description: `Buy top rated books for ${categoryName}. Get the best study guides and master your preparation. Shop Now for Success!`,
    keywords: `buy online books, purchase book online for ${categoryToLowercase}, buy ${categoryToLowercase} online, ${categoryToLowercase} books, online books for ${categoryToLowercase}`,
    alternates: {
      canonical: `/shop/${params.category}`,
    },
  };
}

async function getCategoryProduct() {
  return privateApi<ICategory>("frontend/product-category", {
    next: { revalidate: 1800 },
  });
}

async function getWishlistData() {
  return privateApi<IWishlist>("frontend/product/wishlist-products", {
    cache: "no-store",
  });
}

async function getPopularProducts() {
  return privateApi<IPopularProducts>("frontend/product/popular-products", {
    next: { revalidate: 1800 },
  });
}


export default async function Page({
  params,
  searchParams,
}: {
  params: { category: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  
  const [categoryProduct] = await getCategoryProduct();
  const [wishlistData] = await getWishlistData();
  const [popularProducts] = await getPopularProducts();
 

  const handleProductByCategory = async (category: string, sort_by: string, page:number) => {
    "use server";
    try {
      const [res] = await privateApi<ICategoryWiseProducts>(
        `frontend/product/category-wise-products?category=${category}&page=${page}`,
        body({
          sort_by: sort_by,
        }),
        { method: "POST" }
      );
      // console.log(res.data, "res")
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
          category={categoryProduct.data}
          wishlistData={wishlistData ? wishlistData.data : []}
        />
      </div>

     
    </div>
  );
}
