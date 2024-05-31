import { IProduct } from "@interfaces/Product";

interface IProps {
  product?: IProduct;
}

const Details = ({ product }: IProps) => {
  const {detail} = product;
  return (
    <div className="rounded-lg pl-5 ">
      <div className="w-10/12">
        <h1 className="text-2xl font-semibold mb-10 mt-12">Product Detail</h1>

        <p className="mb-4 flex">
          <span className="w-28">Publisher - </span>
          {product?.brand || "KGS"}
        </p>

        <p className="mb-4 flex">
          <span className="w-28">Age Group - </span>
          {product?.age_group}
        </p>

        <p className="mb-4 flex">
          <span className="w-28">Category - </span>
          {product?.category?.name}
        </p>

        <p className="mb-4 flex">
          <span className="w-28">Product Weight - </span>
          {detail?.product_weight}
        </p>

        <p className="mb-4 flex">
          <span className="w-28">Product Dimension - </span>
          {detail?.product_length} L * {detail?.product_breadth} B * {detail?.product_height} H
        </p>

        <p className="mb-4 flex">
            <span className="w-28">Net Quantity - </span>
            {product?.unit}{" "}
        </p>
      </div>
    </div>
  );
};

export default Details;
