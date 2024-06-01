"use client";

import { IProduct, ISection } from "@interfaces/Product";
import DataSectionCarousel from "./dataSectionCarousel";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import BookCard from "@components/cards/bookCard";
import { memo } from "react";
import { Wishlist } from "@interfaces/Wishlist";

const ProductsCarousel = ({ section, wishlistData }: { section: ISection, wishlistData:Wishlist[] }) => {
    return (
        <div>
            <DataSectionCarousel
                key={section.id}
                slug={section.slug}
                heading={section.name}
                headingStyle="text-lg md:text-2xl"
                products={section.products}
                breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
            >
                {(book: IProduct) => (
                    <BookCard
                        bookTitle={book.name!}
                        mrp_price={book.mrp_price!}
                        selling_price={book.price.toString()!}
                        book={book}
                        slug={book.slug!}
                        id={book.id}
                        image={book.cover}
                        apiData={wishlistData}
                    />
                )}
            </DataSectionCarousel>
        </div>
    );
}

export default memo(ProductsCarousel);
