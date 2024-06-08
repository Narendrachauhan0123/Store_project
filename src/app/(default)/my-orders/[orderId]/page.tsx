import Breadcrumbs from "@components/breadcrumb";
import OrderDetail from "./order-detail";
import GlobalSection from "@components/globalSection";

const OrderDetailPage = ({ params }: { params: { orderId: string } }) => {
    return (
        <div className="mx-3 lg:mx-auto mb-96 ">
            <div className="mb-10 mt-8">
                <Breadcrumbs currentPageTitle="My Orders" />
            </div>

            <GlobalSection>
                <div className="pt-4">
                    <OrderDetail orderId={params.orderId} />
                </div>
            </GlobalSection>
        </div>
    )
}

export default OrderDetailPage;