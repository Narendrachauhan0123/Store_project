import CompletedIcon from "@Icons/completed";
import { Button } from "antd";

const TrackOrderPage = () => {

    const toggleToHomePage = () => {
        localStorage.removeItem("bookStore");
        localStorage.removeItem("orderStore");
    };

    return (
        <div className="w-full sm:w-9/12 xl:w-5/12  mx-auto">
            <div className="grid justify-items-center p-10 my-10">
                <div className="my-5">
                    <CompletedIcon />
                </div>

                <h2 className="text-3xl font-semibold mt-3 text-[#101750]">
                    Your Order Is Completed!
                </h2>
                <p className="text-[#8D92A7] font-semibold text-lg mt-5 flex text-center">
                    Thank you for your order! Your order is being processed and will be
                    completed within 3-6 hours. You will receive an email confirmation
                    when your order is completed.
                </p>

                <div>
                    <Button 
                        type="primary" 
                        className="px-12 py-3 rounded-md w-fit text-lg mt-8"
                        size="large"
                    >
                        Continue Shopping
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default TrackOrderPage;
