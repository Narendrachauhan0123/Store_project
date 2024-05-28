import {
  getPopularProducts,
  getTrendyCollection,
  getWishlistData,
} from "@app/page";
import GlobalSection from "@components/globalSection";
import Books from "@components/seeAll/books";
import React from "react";

export async function generateMetadata({ params }: any) {
  const allCategories = params.type?.replace(/-/g, " ").replace(/\b\w/g, (char:any) => char.toUpperCase())
  const categoryToLowercase = params.category?.replace(/-/g, " ").replace(/\b\w/g, (char:any) => char.toLowerCase())
  return {
    title: ` Get Online All ${allCategories} for Govt Competitive Exams`,
    description: ` Get all ${categoryToLowercase} for government competitive exams online with KGS. Comprehensive, up-to-date resources for your exam success. Buy Now!`,
    keywords: `${categoryToLowercase} for entrance exam, ${categoryToLowercase} for government exams, government exam preparation books, government exam ${categoryToLowercase}, ${categoryToLowercase} for competitive exams`,
    alternates: {
      canonical: `/all-books/${params.type}`,
    },
  };
}

export default async function AllBooksPage({
  params,
  searchParams,
}: {
  params: { type: string };
  searchParams?: { [key: string]: string | undefined };
}) {
  //   console.log(params.type);

  const [popularProducts] = await getPopularProducts();
  const [trendyProducts] = await getTrendyCollection();
  const [wishlistData] = await getWishlistData();

  return (
    <GlobalSection className="mt-6 mb-20 md:my-20 px-3 lg:px-0">
      <Books
        popularProducts={popularProducts.data}
        trendyProducts={trendyProducts.data}
        type={params.type}
        wishlistData={wishlistData.data}
      />
    </GlobalSection>
  );
}
