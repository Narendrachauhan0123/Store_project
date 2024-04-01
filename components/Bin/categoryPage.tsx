// "use client"
// import CustomCard from "components/CustomCard"
// import { ICategory, ISeeAllCategory, IWishlist, Product } from "interfaces"
// import Link from "next/link"
// import React, {  useEffect, useState } from "react"
// import Empty from "components/Empty"
// import Shimmer from "components/shimmer"
// import { LANGUAGE, SORT_BY } from "utils/constant"
// import DropDown from "components/DropDown"
// import Profile from "components/icons/profile"
// import { usePathname, useRouter } from "next/navigation"

// const CategoryBin = () => {
//   const [loading, setLoading] = useState(true)
//   const { data: category, isLoading, load } = useApi<ICategory>("frontend/product-category")
//   const [products, setProducts] = useState([])

//   const router = useRouter()
//   const url = usePathname()
//   const pathname = url?.split('/')[1]

//   const [filter, setFilter] = useState(() => ({
//     category: pathname || "Select Category",
//     sortBy: SORT_BY[0]?.name,
//     lang: "Select Language",
//   }))

//   // useEffect(()=>{
//   //   if(!category) return
//   //   console.log({category})
//   //   setFilter((filter)=>{
//   //   const matched = category.find((datum:any)=>datum.slug==filter.category)
//   //   if(!matched) return filter
//   //   return ({
//   //     ...filter,
//   //     category:matched.name
//   //   })
//   //   })
//   // },[category])

//   useEffect(() => {
//     load()
//   }, [])

//   useEffect(() => {
//     setFilter((filter) => ({ ...filter, pathname }))
//   }, [pathname])

//   const handleLoadProduct = async () => {
  
//     try {
//       const res = await api.post(`frontend/product/category-wise-products?category=${filter.category}`, {
//         sort_by: filter.sortBy,
//       })
//       // console.log(res)
//       setProducts(res.data.data.products)
//       setLoading(false)
//     } catch (e) {
//       console.log({ e })
//     }
//   }
//   // console.log({products})
//   useEffect(() => {
//     handleLoadProduct()
//   }, [filter])

//   // const [sort, setSort] = useState(false)
//   // const [activeLang, setActiveLang] = useState("Select Language")
//   // // const [langOpen, setLangOpen] = useState(false)
//   // const [categoryOpen, setCategoryOpen] = useState(false)
//   // const [heading, setHeading] = useState("")
//   // const [selectedCategory, setSelectedCategory] = useState<Product[]>([])
//   // const [sortByName, setSortByName] = useState("Latest")
//   // const [sortByValue, setSortByValue] = useState("newest")
//   // const [categoryLoading, setCategoryLoading] = useState(true)

//   // const categories = async () => {
//   //   try {
//   //     const res = await api.post<ISeeAllCategory>(
//   //       `frontend/product/category-wise-products?category=${router.query.category}`,
//   //     )
//   //     if (res.data.data.products && res.status === 201) {
//   //       setSelectedCategory(res.data.data.products || [])
//   //       setCategoryLoading(false)
//   //     }
//   //   } catch (error) {
//   //     console.log(error)
//   //   }
//   // }

//   // useEffect(() => {
//   //   if (router.query.category) {
//   //     handleSortBy(sortByValue)
//   //   }
//   // }, [router.query.category])

//   // const handleCategoryChange = (name: string) => {
//   //   const categoryName = name.replace(/ /g, "-")
//   //   router.push(`/${categoryName}`)
//   //   const title = data?.data.find((data) => data.slug === name)?.name
//   //   if (title) {
//   //     setHeading(title)
//   //   }
//   // }

//   // useEffect(() => {
//   //   handleCategoryChange
//   // }, [selectedCategory])

//   // useEffect(() => {
//   //   if (router.query.category) {
//   //     const title = data?.data.find((data) => data.slug === router.query.category)?.name
//   //     if (title) {
//   //       setHeading(title)
//   //     }
//   //   }
//   // }, [data?.data])

//   // const handleSortBy = async (value: string) => {
//   //   setSortByValue(value)
//   //   try {
//   //     const res = await api.post(`frontend/product/category-wise-products?category=${router.query.category}`, {
//   //       sort_by: value,
//   //     })
//   //     if (res.status === 200 || 201 || 202) {
//   //       const sortName = SORT_BY.find((data) => data.value === value)!.name
//   //       setSelectedCategory(res.data.data.products)
//   //       setCategoryLoading(false)
//   //     }
//   //   } catch (error) {
//   //     console.log(error)
//   //   }
//   // }

//   // useEffect(() => {
//   //   if (router.query.category) {
//   //     handleSortBy(sortByValue)
//   //   }
//   // }, [])

//   function getCategoryTitle() {
//     return category?.data.find((datum) => datum.slug == filter.category)?.name || "Select Category"
//   }
//   const { data: wishlistData, isLoading:wishlistLoading, load:wishlistLoad } = useApi<IWishlist>("frontend/product/wishlist-products")
//   useEffect(() => {
//     wishlistLoad()
//   }, [])

// // console.log(products)
//   return (
//     <div className="grid grid-cols-10">
//       <div className=" col-span-10 lg:col-span-2  xl:col-span-2">
//         <div className="sm:flex sm:justify-between lg:block xl:block">
//           <div className="w-auto  sm:w-auto ">
//             {
//               <DropDown
//                 title={getCategoryTitle()}
//                 data={category?.data || []}
//                 onClickItem={(category) => {setFilter((filter) => ({ ...filter, category: category.slug })); router.push(category.slug)}}
//                 // isOpen={isOpen}
//               />
//             }
//             {/* <GlobalDropdown
//               className=" relative z-50 h-[2.5rem]  "
//               buttonWidth="w-full"
//               buttonName={
//                 <>
//                   <span className="xl:text-md lg:text-sm ">{heading}</span>
//                   <div className="ml-7 text-indigo-700 md:ml-10 lg:ml-2">
//                     <DownIcon width="9" height="5" />
//                   </div>
//                 </>
//               }
//               dropdownChildren={
//                 <>
//                   {data?.data.map((category, index) => (
//                     <div key={category.id} className="cursor-pointer py-2 text-sm text-gray-700 dark:text-gray-200">
//                       <p
//                         onClick={() => handleCategoryChange(category.slug)}
//                         className="block px-4 py-2 hover:bg-gray-100 "
//                       >
//                         {category.name}
//                       </p>
//                     </div>
//                   ))}
//                 </>
//               }
//               state={categoryOpen}
//               onClick={() => setCategoryOpen(!categoryOpen)}
//             /> */}
//           </div>

//           <div className="sm:w-auto md:ml-7 lg:ml-0 mt-5 sm:mt-0 lg:mt-5"
//             // className={`${
//             //   // categoryOpen ? "md:mt-0 lg:mt-72 xl:mt-72" : "md:mt-0 lg:mt-5 xl:mt-5"
//             // }  sm:w-auto md:ml-7 lg:ml-0`}
//           >
//             <DropDown
//               title={filter.lang}
//               data={LANGUAGE}
//               onClickItem={(lang) => setFilter((filter) => ({ ...filter, lang: lang.name }))}
//             />
//             {/* <GlobalDropdown
//               className=" relative z-40 mt-5 h-[2.5rem] sm:mt-0 "
//               buttonWidth="w-full "
//               buttonName={
//                 <>
//                   <span className="md:text-sm lg:text-sm xl:text-lg">Select Language</span>
//                   <div className="ml-7 text-indigo-700 md:ml-10 lg:ml-3">
//                     <DownIcon width="9" height="5" />
//                   </div>
//                 </>
//               }
//               dropdownChildren={
//                 <>
//                   {LANGUAGE.map((lang, index) => (
//                     <div key={index} className="cursor-pointer py-2 text-sm text-gray-700 dark:text-gray-200">
//                       <p className="block px-4 py-2 hover:bg-gray-100 ">{lang.name}</p>
//                     </div>
//                   ))}
//                 </>
//               }
//               state={langOpen}
//               onClick={() => setLangOpen(!langOpen)}
//             /> */}
//           </div>

//           <div className="sm:w-auto md:ml-7 md:block lg:ml-0 mt-5 sm:mt-0   lg:hidden">
//             <DropDown
//               title={
//                 <>
//                   <b>Sort By :</b> {filter.sortBy}
//                 </>
//               }
//               data={SORT_BY}
//               onClickItem={(sort) => setFilter((filter) => ({ ...filter, sortBy: sort.name }))}
              
//             />
//             {/* <GlobalDropdown
//               className=" relative z-20 mt-5  h-[2.5rem] sm:mt-0 "
//               buttonWidth="w-full"
//               buttonName={
//                 <>
//                   <span className="text-md "></span>
//                   <div className="ml-7 text-indigo-700 md:ml-10">
//                     <DownIcon width="9" height="5" />
//                   </div>
//                 </>
//               }
//               dropdownChildren={
//                 <>
//                   {SORT_BY.map((sortBy, index) => (
//                     <div key={index} className="py-2 text-sm text-gray-700 dark:text-gray-200">
//                       <p
//                         onClick={() => handleSortBy(sortBy.value)}
//                         className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
//                       >
//                         {sortBy.name}
//                       </p>
//                     </div>
//                   ))}
//                 </>
//               }
//               state={sort}
//               onClick={() => setSort(!sort)}
//             /> */}
//           </div>
//         </div>
//       </div>

//       <div className=" col-span-10 mt-8 lg:col-span-8 lg:ml-5 lg:mt-0 xl:col-span-8">
//         <Shimmer isLoading={loading} type="book" className="mt-5">
//           <Empty
//             isEmpty={products.length === 0}
//             EmptyComponent={<img src="images/no-data.png" className="sm:h-96 sm:w-96 " />}
//           >
//             <div>
//               <div className="relative lg:flex lg:justify-between ">
//                 <h1 className=" text-lg font-bold text-gray-800  sm:text-2xl ">Popular {filter.category}</h1>
//                 <div className="hidden lg:block lg:w-4/12 xl:w-3/12 2xl:w-2/12">
//                   <DropDown
//                     title={
//                       <>
//                         <b>Sort By : </b> {filter.sortBy}
//                       </>
//                     }
//                     data={SORT_BY}
//                     onClickItem={(sort) => setFilter((filter) => ({ ...filter, sortBy: sort.name }))}
//                   />
//                   {/* <GlobalDropdown
//                     buttonName={
//                       <>
//                         <span className="text-md ">
//                           <span className="font-semibold">Sort By :</span> {sortByName}
//                         </span>
//                         <div className="ml-10 text-indigo-700">
//                           <DownIcon width="9" height="5" />
//                         </div>
//                       </>
//                     }
//                     dropdownChildren={
//                       <>
//                         {SORT_BY.map((sortBy, index) => (
//                           <div key={index} className="py-2 text-sm text-gray-700 dark:text-gray-200">
//                             <p
//                               onClick={() => handleSortBy(sortBy.value)}
//                               className="block cursor-pointer px-4 py-2 hover:bg-gray-100"
//                             >
//                               {sortBy.name}
//                             </p>
//                           </div>
//                         ))}
//                       </>
//                     }
//                     state={sort}
//                     onClick={() => setSort(!sort)}
//                   /> */}
//                 </div>
//               </div>

//               <div className="mb-72 mt-5 grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
//                 {products?.map((book, index) => (
//                   // <Link href={`${book.slug}/product-detail?id=${book.id}`}>
//                     <CustomCard
//                       key={index}
//                       type="book"
//                       category={true}
//                       book={book}
//                       quantity={1}
//                       backgroundColor="bg-white"
//                       borderStyles={{ className: "border hover:shadow-xl md:rounded-2xl rounded-3xl" }}
//                       buttonStyles={{
//                         className:
//                           "mx-auto  mt-4 w-11/12 md:mt-0 md:w-full lg:mx-auto  lg:mt-4 lg:w-11/12 xl:mt-0 xl:w-full ",
//                       }}
//                       wishlistData={wishlistData?.data}
//                       reloadWishlist={()=>wishlistLoad()}
//                     />
//                   // </Link>
//                 ))}
//               </div>
//             </div>
//           </Empty>
//         </Shimmer>
//       </div>
//     </div>
//   )
// }

// export default CategoryBin

export default function CategoryBin(){
  return(
    <div>See the above code </div>
  )
}
