'use client'

import CustomCard from "components/CustomCard"
import React from "react"

const ProductDesc = (data: any) => {
  // console.log(data)

  return (
    <div className="rounded-lg  border border-[#EFF0F6] px-10 pt-16 pb-10 product-detail-shadow">
      {data && (
        <CustomCard
          type="content"
          heading="Product Description"
          headingStyles={{ className: " text-2xl md:text-3xl font-semibold" }}
          content={data?.data.details}
          className="font-medium"
          width="11/12"
        />
      ) }
    </div>
  )
}

export default ProductDesc
