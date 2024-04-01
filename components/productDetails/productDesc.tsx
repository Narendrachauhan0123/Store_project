'use client'

import CustomCard from "components/CustomCard"
import ShimmerComponent from "components/shimmerComponent"
import React from "react"

const ProductDesc = (data: any) => {
  // console.log(data)

  return (
    <div className="rounded-lg border p-10 box-shadow">
      {data ? (
        <CustomCard
          type="content"
          heading="Product Description"
          headingStyles={{ className: "text-xl font-bold" }}
          content={data?.data.details}
          className="font-medium"
          width="11/12"
        />
      ) : (
        <ShimmerComponent type="desc" />
      )}
    </div>
  )
}

export default ProductDesc
