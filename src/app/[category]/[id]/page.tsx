import api from "@api/dynamic";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { getAuth } from "@auth/index";
import { useAuth, useToken } from "@auth/useAuth";
import Breadcrumbs from "@components/breadcrumb";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import BookDetails from "@components/productDetails/bookDetails";
import DescReview from "@components/productDetails/descReview";
import Faqs from "@components/productDetails/faqs";
import { ISubmitReview } from "@components/productDetails/submitReview";
import { IPopularProducts, IProductDetail, IWishlist } from "@interfaces/index";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

async function getPopularProducts() {
  return privateApi<IPopularProducts>("frontend/product/popular-products", {
    next: { revalidate: 1800 },
  });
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
  const [popularProducts] = await getPopularProducts();
  const [productDetail] = await getProductDetail(params.category);
  const [wishlistData] = await getWishlistData();
  const auth = await getAuth();

  const submitReview = async (form: ISubmitReview) => {
    "use server";

    const star = form.star;
    const review = form.review;

    try {
      const payload = {
        star: star,
        review: review,
        product_id: productDetail.data.id,
      };

      if (auth?.token) {
        if (form.policy == true) {
          const res = await privateApi(
            `frontend/product-review`,
            body(payload),
            { method: "POST" },
          );
          revalidateTag("product-detail");
          return res;
        } else {
          alert("Checkbox should be Ticked !");
        }
      } else {
        redirect("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="mx-3 lg:mx-auto ">
        <div className="mb-10 mt-8">
          <Breadcrumbs currentPageTitle={"Product Detail"} />
        </div>
        <div className="" style={{ height: "100%" }}>
          <BookDetails
            data={productDetail.data}
            wishlistData={wishlistData ? wishlistData.data : []}
          />
          <DescReview data={productDetail.data} submit={submitReview} />
          <Faqs />
        </div>
        {popularProducts && (
          <div className="mt-10  pb-7 ">
            <DataSectionCarousel
              id={popularProducts?.data.map((data) => data.id).toString()}
              subHeading={popularProducts.data.map(
                (data) => data.product_category?.name,
              )}
              bookData={popularProducts?.data}
              heading="Popular Books"
              slug="popular-products"
              headingStyle="md:pl-10 text-2xl  font-semibold  "
            />
          </div>
        )}
      </div>
    </>
  );
}
