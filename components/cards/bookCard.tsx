import Image from 'next/image'
import React from 'react'

interface IBookCard{
    bookTitle:string
    bookSubtitle:string
    mrp_price:string
    selling_price:string
}

const BookCard = ({bookSubtitle,bookTitle,mrp_price,selling_price}:IBookCard) => {
  return (
    <div
    className={`hover:box-shadow overflow-hidden  hover:border-indigo-700 `}
  >
    <div className="relative pt-5 pb-2 bg-gray-100 lg:pb-2 lg:pt-8">
      <div className="flex justify-center ">

        <Image
          src="/images/book-image.png"
          alt="book"
          width={0}
          height={0}
          className="w-24 h-28 sm:h-20 sm:w-20 md:h-36 md:w-28 lg:h-40 lg:w-36 xl:h-48 xl:w-36 2xl:h-56 2xl:w-40"
        />
      </div>
     
    </div>
    <div className="px-4 py-2">
      <h3 className="md:text-md smaller-text book-card-name font-bold lg:text-lg xl:text-xl text-[#222]">
        {bookTitle}
      </h3>
      <p className="md:text-md smaller-text book-card-name font-medium lg:text-lg xl:text-lg text-[#222]">{bookSubtitle}</p>
    </div>
    <hr className="h-0.5 border-t-0 bg-neutral-100 opacity-100" />
    <div className="flex items-center justify-between px-3 py-2">
      <div>
        <span className="font-semibold  smaller-text sm:mr-2">&#8377;{Number(selling_price)}</span>
        <span className="smaller-text ml-1 text-[#797979] font-semibold line-through  sm:ml-1">
          &#8377;{Number(mrp_price)}
        </span>
      </div>
      <div>
        <p className="smaller-text mt-1 text-[#249B3E] sm:mt-0  font-bold">
          Save - &#8377;{Number(mrp_price) - Number(selling_price!)}
        </p>
      </div>
    </div>
  </div>
  )
}

export default BookCard