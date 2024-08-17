import ShoppingPage from "@components/shop/shopping-page";
import { Suspense } from "react";

const Page = ({searchParams}:any) => {
  return (
    <Suspense>
      <ShoppingPage searchParams={searchParams}  />
    </Suspense>
  );
};

export default Page;
