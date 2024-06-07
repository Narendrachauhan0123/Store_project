import { IDetail } from "@interfaces/Product";

const ProductDesc = ({ detail }: { detail: IDetail }) => {
  const removeHtmlTags = (htmlString:string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    return doc.body.textContent || "";
  };
  return (
    <div className="rounded-lg   pl-5 ">
      <div className="w-11/12 xl:w-10/12">
        <p className=" mb-5">{detail?.description && removeHtmlTags(detail?.description)}</p>
      </div>
    </div>
  );
};

export default ProductDesc;
