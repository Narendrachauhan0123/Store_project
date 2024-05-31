"use client";

import { useProductQuery } from "@api/product/get-product";
import GlobalSection from "@components/globalSection";
import Loader from "@components/loader";
import ProductDetails from "@components/productDetails/productDetails";
import DescReview from "@components/productDetails/descReview";
import DiscoverStore from "@components/productDetails/discoverStore";
import RecentlyViewed from "@components/productDetails/recentlyViewed";

interface IProps {
    slug: string;
}

export default function ProductDetail({ slug }: IProps) {
    const { data: product, isLoading } = useProductQuery(slug);
    if (isLoading) return <Loader />;
    if (!product) return <Loader />;
    return (
        <div>
            <GlobalSection className="px-3 lg:px-0">
                <ProductDetails product={product} />
            </GlobalSection>
            
            <DescReview product={product} />

            <GlobalSection className="mt-10 md:mt-20 lg:mt-28 px-3 lg:px-0">
                <RecentlyViewed />
            </GlobalSection>

            <GlobalSection className="mt-10 md:my-32 px-3 lg:px-0">
                <DiscoverStore />
            </GlobalSection>
        </div>
    )
}
