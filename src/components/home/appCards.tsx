import CustomCard from "@components/CustomCard";
import { Android, Apple } from "public/icons";
import RightArrow from "public/icons/navigation-arrow/rightArrow";
import SubscribeTick from "public/icons/subscribeTick";

export default function AppCards() {
  return (
    <>
      <div className="mx-4 mt-10 block rounded-3xl border bg-indigo-900 px-5 py-16 sm:hidden ">
        <CustomCard
          type="content"
          heading="Download our app for iOS and iPadOS"
          content="Lorem ipsum dolor sit amet consectetur adipiscing elit dolor semper at ac tempus"
          button={
            <>
              <Apple />
              <span className="ml-2">Download for iOS</span>
            </>
          }
          headingStyles={{
            className: "text-4xl font-bold",
          }}
          className="grid text-center text-white"
          contentStyles={{
            className: "text-md my-2",
          }}
          buttonType="empty"
          buttonStyles={{
            className:
              "bg-white w-full flex text-center justify-center rounded-full text-xl  py-6 ",
          }}
        />
      </div>

      <div className="mx-4 mt-10 block rounded-3xl border border-gray-400 px-5 py-16 sm:hidden">
        <CustomCard
          type="content"
          heading="Download our app for Android"
          content="Lorem ipsum dolor sit amet consectetur adipiscing elit dolor semper at ac tempus"
          button={
            <div className="flex items-center">
              <Android />
              <span className="ml-2">Download for Android</span>
            </div>
          }
          headingStyles={{
            className: "text-4xl font-bold text-indigo-900",
          }}
          className=" grid text-center"
          contentStyles={{
            className: "text-md my-2 text-indigo-900",
          }}
          buttonType="filled"
          buttonStyles={{
            className:
              "flex text-center justify-center w-full  rounded-full text-xl py-6",
          }}
        />
      </div>

      <div className="mx-4 mt-10 block rounded-3xl border border-gray-400 px-5 py-12 pt-16 sm:hidden">
        <CustomCard
          type="content"
          heading="Subscribe to our weekly email newsletter!"
          formInput="Enter your email"
          button={
            <div className="flex items-center">
              <span className="mr-2">SUBSCRIBE </span>
              <RightArrow />
            </div>
          }
          headingStyles={{
            className: "text-3xl font-bold text-indigo-900 pb-8 ",
          }}
          className=" grid text-center"
          buttonType="filled"
          buttonStyles={{
            className:
              "w-full flex text-center justify-center  rounded-full text-xl py-3 ",
          }}
          additionalData={
            <div className="mt-8 flex items-center justify-center">
              <SubscribeTick />{" "}
              <span className="ml-2 font-semibold text-indigo-900">
                Join the 10,000 users in our newsletter
              </span>
            </div>
          }
        />
      </div>
    </>
  );
}
