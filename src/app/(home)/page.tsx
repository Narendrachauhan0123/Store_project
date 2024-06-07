import AppCards from "@components/home/appCards";
import FooterSection from "@components/home/footerSection";
import HomePageOtherList from "./other-home-list";
import HomeSliders from "./home-sliders";
import PaymentDoneModal from "@components/cart/paymentDoneModal";
import OrderInvoicePage from "@components/orders/orderInvoice";

export async function generateMetadata() {
  return {
    title: `Buy Best Books to Prepare for Entrance or Government Exams`,
    description: `Discover the best books to prepare for Entrance and Government Exams. Boost your success with top-rated study guides and practice materials. Buy Now!`,
    keywords: `buy online competition books, buy government exam books, online kgs store, kgs store online, purchase books for competitive exams`,
    alternates: {
      canonical: `/`,
    },
  };
}

export default async function Page() {
  return (
    <div className="mt-3">
      <HomeSliders />
      <HomePageOtherList />
      <AppCards />
      <div className="mt-20 md:mt-48 ">
        <FooterSection />
      </div>
    </div>
  );
}
