import ShoppingPage from "@components/shop/shopping-page";
import { Suspense } from "react";

const Page = () => {
  return (
    <Suspense>
      <ShoppingPage />
    </Suspense>
  );
};

export default Page;
