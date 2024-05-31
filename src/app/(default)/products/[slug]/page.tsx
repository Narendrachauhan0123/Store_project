import Breadcrumbs from "@components/breadcrumb";
import ProductDetail from "@components/productDetails/productDetail";

// export async function generateMetadata({ searchParams, params }: any) {

//   const categoryName = params.category?.replace(/-/g, " ").replace(/\b\w/g, (char:any) => char.toUpperCase())
//   return {
//     title: `Buy Online ${categoryName}`,
//     description: `Buy ${categoryName}, essential for IAS preparation. Stay updated and excel in your exams!`,
//     keywords: `buy online books, buy books online, buy books for competition exam preparation, online books for entrance exam prepartion, kgs store online`,
//     alternates: {
//       canonical: `/shop/${params.category}/product-detail?id=${params.id}`,
//     },
//   };
// }

const Page = ({ params }: { params: { slug: string } }) => {
    return (
        <>
            <div className="mb-10 mt-8">
                <Breadcrumbs currentPageTitle={"Product Detail"} />
            </div>
            <ProductDetail slug={params.slug} />
        </>
    )
}


export default Page;