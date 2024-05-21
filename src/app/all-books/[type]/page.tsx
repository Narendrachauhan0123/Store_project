import {
  getPopularProducts,
  getTrendyCollection,
  getWishlistData,
} from "@app/page";
import Empty from "@components/Empty";
import BookCard from "@components/cards/bookCard";
import GlobalSection from "@components/globalSection";
import Trendy from "@components/home/trendy";
import Books from "@components/seeAll/books";
import React from "react";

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
    <GlobalSection className="my-20">
      <Books
        popularProducts={popularProducts.data}
        trendyProducts={trendyProducts.data}
        type={params.type}
        wishlistData={wishlistData.data}
      />
    </GlobalSection>
  );
}
