import { PopularProduct, ProductDetail } from "@interfaces/index";
import React from "react";

interface IData {
  data: ProductDetail;
}

const Details = ({ data }: IData) => {
  // console.log(data);
  return (
    <div className="rounded-lg   pl-5 ">
      {/* {data && (
        <div className="w-10/12">
          <h1 className="text-2xl font-semibold mb-10 mt-12">Product Detail</h1>

          {data.publisher.name && (
            <p className="mb-4 flex">
              <span className="w-28">Publisher - </span>
              {data.publisher.name}{" "}
            </p>
          )}
          {data.published_year && (
            <p className="mb-4 flex">
              <span className="w-28">Language - </span>
              {data.published_year}
            </p>
          )}
          {data.product_details.length > 0 && (
            <p className="mb-4 flex">
              <span className="w-28">Age Group - </span>
              {data.product_details.map((age) => age.age_group)}
            </p>
          )}
          {data.product_details.length > 0 && (
            <p className="mb-4 flex">
              <span className="w-28">Item Weight - </span>
              {data.product_details.map((age) => age.product_weight)}{" "}
            </p>
          )}
          {data.product_details.length > 0 && (
            <p className="mb-4 flex  ">
              <span className="w-28 ">Dimensions - </span>
              {data.product_details.map((age, index) => (
                <p key={index}>
                  {age.product_length} * {age.product_breadth} *{" "}
                  {age.product_height}
                </p>
              ))}
            </p>
          )}
          {data.stock && (
            <p className="mb-4 flex">
              <span className="w-28">Net Quantity - </span>
              {data.stock}{" "}
            </p>
          )}
        </div>
      )} */}
    </div>
  );
};

export default Details;
