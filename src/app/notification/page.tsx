import React from "react";
import Breadcrumbs from "@components/breadcrumb";
import Cross from "public/icons/cross";
import { NOTIFICATIONS } from "@utils/constant";

export default async function Page() {
  return (
    <div className="mx-3 lg:mx-auto mb-96 ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Notifications" />
      </div>

      <div className="mb-7 rounded-lg border px-8 pb-12 pt-10 shadow-xl">
        <h2 className="mb-9 text-3xl font-semibold">My Notifications</h2>
        <div className="mb-32 ml-12 mr-8 mt-12 divide-y divide-solid">
          {NOTIFICATIONS.map((list, index) => (
            <div key={index} className="mt-2 flex justify-between ">
              <div className="mt-5 flex" key={index}>
                <div
                  className="mr-2 h-11 w-11 rounded-full"
                  style={{ backgroundColor: "rgba(219, 221, 255, 1" }}
                ></div>
                <div>
                  <div className=" flex w-8/12 items-center">
                    <div className="">{list.notification}</div>
                  </div>
                  <div className="mt-3 text-gray-600">{list.date}</div>
                </div>
              </div>
              <div className="mt-4 cursor-pointer">
                <Cross height={10} width={10} onClick="" />
              </div>
            </div>
          ))}
          <hr className="my-4 border-t border-gray-200" />
        </div>
      </div>
    </div>
  );
}
