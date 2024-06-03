import { privateApi } from "@api/privateApi";
// import { getWishlistData } from "@app/page";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import ShowPromotions from "@components/promotion/showPromotions";
// import { IPromotionData } from "@interfaces/index";
import React from "react";

export async function generateMetadata({ params }: any) {
  return {
    title: `Buy ${params.slug} Exam Preparation Books at Amazing Deals`,
    description: ` Get ${params.slug} exam preparation books at amazing deals. Find the top study guides and materials to boost your success. Shop now for the best offer!`,
    keywords: `best book for ${params.slug} exams, buy online books for ${params.slug} exams, ${params.slug} exam books, online purchase books for ${params.slug} exams, buy books for ${params.slug} exams`,
    alternates: {
      canonical: `/promotions/${params.slug}`,
    },
  };
}

// function getPromotionData(slug: string) {
//   return privateApi<IPromotionData>(`frontend/promotion/products/${slug}`, {
//     // next:{revalidate:1800}
//     cache: "no-store",
//   });
// }

export default async function Promotions({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { [type: string]: string };
}) {
  // console.log(params.slug)
  // console.log({searchParams})
  // const [promotion] = await getPromotionData(params.slug);
  // const [wishlistData] = await getWishlistData();
  // console.log(promotion)
  return (
    <>
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle={params.slug} />
      </div>

      {/* <GlobalSection>
        <ShowPromotions
          slug={params.slug}
          promotionData={promotion.data}
          wishlistData={wishlistData}
        />
      </GlobalSection> */}
    </>
  );
}
