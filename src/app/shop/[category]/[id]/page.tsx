import { privateApi } from "@api/privateApi";
import { getAuth } from "@auth/index";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import BookDetails from "@components/productDetails/bookDetails";
import DescReview from "@components/productDetails/descReview";
import DiscoverStore from "@components/productDetails/discoverStore";
import RecentlyViewed from "@components/productDetails/recentlyViewed";
import { IProductDetail, IWishlist } from "@interfaces/index";

export async function generateMetadata({ searchParams, params }: any) {
  
  const categoryName = params.category?.replace(/-/g, " ").replace(/\b\w/g, (char:any) => char.toUpperCase())
  return {
    title: `Buy Online ${categoryName}`,
    description: `Buy ${categoryName}, essential for IAS preparation. Stay updated and excel in your exams!`,
    keywords: `buy online books, buy books online, buy books for competition exam preparation, online books for entrance exam prepartion, kgs store online`,
    alternates: {
      canonical: `/shop/${params.category}/product-detail?id=${params.id}`,
    },
  };
}

async function getProductDetail(category: string) {
  return privateApi<IProductDetail>(`frontend/product/show/${category}`, {
    next: { revalidate: 1800, tags: ["product-detail"] },
  });
}

async function getWishlistData() {
  return privateApi<IWishlist>("frontend/product/wishlist-products", {
    cache: "no-store",
  });
}

export default async function Page({
  params,
  searchParams,
}: {
  params: { category: string; id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const [productDetail] = await getProductDetail(params.category);
  const [wishlistData] = await getWishlistData();
  const auth = await getAuth();

  // const submitReview = async (form: ISubmitReview) => {
  //   "use server";

  //   const star = form.star;
  //   const review = form.review;

  //   try {
  //     const payload = {
  //       star: star,
  //       review: review,
  //       product_id: productDetail.data.id,
  //     };

  //     if (auth?.token) {
  //       if (form.policy == true) {
  //         const res = await privateApi(
  //           `frontend/product-review`,
  //           body(payload),
  //           { method: "POST" }
  //         );
  //         revalidateTag("product-detail");
  //         return res;
  //       } else {mb-0 md:mb-10 xl:mb-0
  //         alert("Checkbox should be Ticked !");
  //       }
  //     } else {
  //       redirect("/login");
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  return (
    <>
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle={"Product Detail"} />
      </div>
      <div className="" style={{ height: "100%" }}>
        <GlobalSection className="px-3 lg:px-0">
          <BookDetails
            data={productDetail.data}
            wishlistData={wishlistData ? wishlistData.data : []}
          />
        </GlobalSection>
        <DescReview data={productDetail.data} />
        {/* <Faqs /> */}

        <GlobalSection className="mt-10 md:mt-20 lg:mt-28 px-3 lg:px-0">
          <RecentlyViewed />
        </GlobalSection>

        <GlobalSection className="mt-10 mb-32 md:my-32 px-3 lg:px-0">
          <DiscoverStore />
        </GlobalSection>
      </div>
    </>
  );
}
