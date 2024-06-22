"use client";

import { useRelatedProductsQuery } from "@api/product/get-related-product";
import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { IProduct } from "@interfaces/Product";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import React from "react";

const RelatedProducts = ({ slug }: any) => {
    const { data } = useRelatedProductsQuery({ slug });
    if(!data) return <></>;
    return (
        <div>
            <DataSectionCarousel
                heading={"Related Products"}
                products={data ? data.slice().reverse() : []}
                breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
                isCheckout
            >
                {(book: IProduct) => (
                    <BookCard
                        bookTitle={book.name!}
                        mrp_price={book.mrp_price!}
                        selling_price={book.mrp_price!}
                        book={book}
                        slug={book.slug!}
                        id={book.id}
                        rating={5}
                        image={book.cover!}
                    />
                )}
            </DataSectionCarousel>
        </div>
    );
};

export default RelatedProducts;
