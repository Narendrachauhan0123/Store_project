"use client";

import { IProduct, ISection } from "@interfaces/Product";
import DataSectionCarousel from "./dataSectionCarousel";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import BookCard from "@components/cards/bookCard";
import { memo } from "react";

const ProductsCarousel = ({ section, type="shop"}: { section: ISection, type?:string}) => {
    return (
       section.products?.length! > 0 && <div>
            <DataSectionCarousel
                key={section.id}
                slug={section.slug}
                heading={section.name}
                headingStyle="text-lg md:text-2xl"
                products={section.products}
                breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
                type={type}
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
                        rating={Number(book.rating_star)}
                    />
                )}
            </DataSectionCarousel>
        </div>
    );
}

export default memo(ProductsCarousel);
