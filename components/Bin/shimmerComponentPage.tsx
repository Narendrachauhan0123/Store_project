// 'use client'

// import React, {  useEffect, useState } from "react"
// import { Shimmer } from "react-shimmer"

// export type ShimmerType = "avatar" | "content" | "image" | "book" | "cart" | "desc" | "payment" | "address"

// interface IShimmer {
//   type: ShimmerType
//   numberOfItems?: number
//   imageContent?: boolean
//   className?: string
//   heading?: boolean
// }

// export default function ShimmerComponentPage({ type, numberOfItems, imageContent, className, heading }: IShimmer) {
//   const avatarShimmer = () => {
//     return (
//       <div>
//         <div>
//           <div className="mb-3 flex">
//             <div className="mr-5 grid items-center">
//               <div className="rounded-3xl bg-indigo-900 px-4 py-2 text-center text-lg font-bold text-white">
//                 <Shimmer width={60} height={60} />
//               </div>
//             </div>
//             <div>
//               <Shimmer width={200} height={20} />
//               <Shimmer width={80} height={50} />
//               <Shimmer width={80} height={30} />
//             </div>
//           </div>
//           <div className="mx-auto flex w-11/12 items-center justify-center ">
//             <Shimmer width={150} height={200} />
//           </div>
//         </div>
//       </div>
//     )
//   }

//   const contentShimmer = () => {
//     return (
//       <div>
//         <div className="mb-5">
//           <Shimmer width={600} height={45} className="rounded-lg" />
//         </div>
//         <div className={` mb-4`}>
//           <Shimmer width={300} height={20} className="rounded-lg" />
//         </div>
//         <div className={` mb-4`}>
//           <Shimmer width={100} height={20} />
//         </div>

//         <div className="flex ">
//           <Shimmer height={20} width={50} />
//           <Shimmer height={20} width={50} className="ml-5" />
//         </div>

//         <div className={` mb-5 mt-10 flex items-center`}>
//           <Shimmer height={20} width={50} />
//           <Shimmer height={40} width={40} className="ml-4" />
//           <Shimmer height={20} width={90} className="ml-4" />
//           <Shimmer height={20} width={40} className="ml-4 rounded" />
//           <Shimmer height={20} width={40} className="ml-4" />
//         </div>

//         <div className="mt-10">
//           <Shimmer height={20} width={150} />
//         </div>

//         <div className="mt-5">
//           <Shimmer height={50} width={500} />
//         </div>
//         <div className="my-5 flex">
//           <Shimmer height={50} width={250} className="rounded-lg" />
//           <Shimmer height={50} width={250} className="ml-6 rounded-lg" />
//         </div>

//         <Shimmer height={200} width={400} className="rounded-lg" />
//       </div>
//     )
//   }
//   const descShimmer = () => {
//     return (
//       <div>
//         <Shimmer height={20} width={150} className="rounded-xl" />

//         <div className="mt-5">
//           <Shimmer height={30} width={1000} />
//         </div>
//       </div>
//     )
//   }
//   const imageShimmer = () => {
//     const [numberOfItems, setNumberOfItems] = useState(0)
//     useEffect(() => {
//       const getWindowWidth = () => {
//         if (typeof window !== "undefined") {
//           return window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
//         }
//         return 0
//       }

//       const getNumberOfItems = () => {
//         const width = getWindowWidth()
//         if (width < 576) {
//           return 1
//         } else if (width < 768) {
//           return 2
//         } else if (width < 992) {
//           return 3
//         } else if (width < 1250) {
//           return 4
//         } else if (width < 1500) {
//           return 5
//         } else {
//           return 6
//         }
//       }

//       setNumberOfItems(getNumberOfItems())
//     }, [])

//     return (
//       <div className="flex flex-row items-center">
//         {Array.from({ length: numberOfItems }, (_, index) => (
//           <div className="w-full" key={index}>
//             <div className=" gap-5">
//               <div>
//                 <Shimmer width={200} height={200} className="rounded-lg" />
//               </div>
//               <div className="mt-4">
//                 <Shimmer height={20} width={150} className="rounded-full" />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     )
//   }

//   const bookShimmer = () => {
//     const [numberOfItems, setNumberOfItems] = useState(0)

//     useEffect(() => {
//       const getWindowWidth = () => {
//         if (typeof window !== "undefined") {
//           return window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
//         }
//         return 0
//       }

//       const getNumberOfItems = () => {
//         const width = getWindowWidth()
//         if (width < 576) {
//           return 1
//         } else if (width < 768) {
//           return 2
//         } else if (width < 992) {
//           return 2
//         } else if (width < 1200) {
//           return 3
//         } else if (width < 1401) {
//           return 3
//         } else {
//           return 4
//         }
//       }

//       setNumberOfItems(getNumberOfItems())
//     }, [])
//     return (
//       <div className="">
//           <div className="mb-5">
//             <Shimmer height={40} width={400} className="rounded-lg" />
//           </div>
//         <div className="flex gap-12">
//           {Array.from({ length: numberOfItems }, (_, index) => (
//             <div key={index} className="w-full ">
//               <div className="rounded-lg  border">
//                 <div className="relative bg-gray-100 pb-2 pt-5 lg:pb-2 lg:pt-8">
//                   <div className="flex justify-center ">
//                     <Shimmer width={150} height={200} className="mb-2 rounded-lg" />
//                   </div>
//                 </div>
//                 <div className="px-4 py-2">
//                   <Shimmer width={200} height={20} className="mt-5 rounded-full" />
//                   <Shimmer width={150} height={15} className="mb-2 mt-4 rounded-full" />
//                 </div>
//                 <hr className="h-0.5 border-t-0 bg-neutral-100 opacity-100" />
//                 <div className="flex items-center justify-between px-3 py-2 ">
//                   <div className="flex">
//                     <Shimmer width={50} height={20} className="rounded-full" />
//                     <Shimmer width={50} height={20} className="ml-4 rounded-full" />
//                   </div>
//                   <div>
//                     <Shimmer width={90} height={25} className="rounded-full" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     )
//   }
//   const cartShimmer = () => {
//     return (
//       <div className={`flex`}>
//         <div className="flex w-6/12 ">
//           <Shimmer width={100} height={50} />
//           <h2 className="ml-4 grid items-center text-base font-medium">
//             <Shimmer width={50} height={20} />
//           </h2>
//         </div>
//         <div className="grid w-2/12 items-center justify-items-center ">
//           <div className="flex items-center justify-items-center rounded-lg border border-gray-300 px-4 py-1"></div>
//         </div>
//         <div className="grid w-2/12 items-center justify-items-center ">
//           <Shimmer width={100} height={50} />
//         </div>
//         <div className="grid w-2/12 items-center justify-items-center ">
//           <Shimmer width={100} height={50} />
//         </div>
//         <div className=" grid cursor-pointer items-end" style={{ width: "5%" }}>
//           <Shimmer width={20} height={20} />
//         </div>
//       </div>
//     )
//   }

//   const paymentShimmer = () => {
//     return (
//       <div>
//         {Array.from({ length: 2 }, (_, index) => (
//           <div key={index} className=" mt-5   ">
//             <div className=" relative w-fit rounded-xl border">
//               <Shimmer height={80} width={1000} className="rounded-xl opacity-25" />

//               <div className="absolute left-5 top-6">
//                 <div className="flex items-center  ">
//                   <Shimmer height={20} width={20} className="rounded-full border opacity-100" />
//                   <Shimmer height={30} width={300} className="ml-8 rounded-lg border  opacity-100" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     )
//   }

//   const addressShimmer = () => {
//     const [numberOfItems, setNumberOfItems] = useState(0)
//     useEffect(() => {
//       const getWindowWidth = () => {
//         if (typeof window !== "undefined") {
//           return window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
//         }
//         return 0
//       }

//       const getNumberOfItems = () => {
//         const width = getWindowWidth()
//         if (width < 576) {
//           return 1
//         } else if (width < 768) {
//           return 2
//         } else if (width < 992) {
//           return 2
//         } else if (width < 1250) {
//           return 2
//         } else if (width < 1500) {
//           return 3
//         } else {
//           return 3
//         }
//       }

//       setNumberOfItems(getNumberOfItems())
//     }, [])
//     return (
//       <div className={` flex flex-row items-center mb-10`}>
//         {Array.from({ length: numberOfItems }, (_, index) => (
//           <div key={index} className="p-6 rounded-xl shadow-xl bg-white w-1/3 ml-6 mb-5">
//             <div>
//               <Shimmer width={200} height={30} className="rounded-full" />
//             </div>

//             <div className="mt-5">
//               <div className="flex justify-between">
//                 <Shimmer width={80} height={20} className="rounded" />
//                 <Shimmer width={100} height={20} className="rounded" />
//               </div>
//               <div className="flex justify-between mt-5">
//                 <Shimmer width={80} height={20} className="rounded" />
//                 <Shimmer width={100} height={20} className="rounded" />
//               </div>
//               <div className="flex justify-between mt-5">
//                 <Shimmer width={80} height={20} className="rounded" />
//                 <Shimmer width={100} height={20} className="rounded" />
//               </div>
//               <div className="flex justify-between mt-5">
//                 <Shimmer width={80} height={20} className="rounded" />
//                 <Shimmer width={100} height={20} className="rounded" />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     )
//   }

//   switch (type) {
//     case "avatar":
//       return avatarShimmer()
//     case "content":
//       return contentShimmer()
//     case "image":
//       return imageShimmer()
//     case "book":
//       return bookShimmer()
//     case "cart":
//       return cartShimmer()
//     case "desc":
//       return descShimmer()
//     case "payment":
//       return paymentShimmer()
//     case "address":
//       return addressShimmer()
//   }
// }


export default function ShimmerComponentPage(){
  return(
    <div>See the above code</div>
  )
}