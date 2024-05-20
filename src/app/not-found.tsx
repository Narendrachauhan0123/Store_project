"use client";

import { NotFound } from "@Image/index";
import GlobalSection from "@components/globalSection";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const PageNotFound = () => {
  const router = useRouter();
  const handleGoToHome = () => {
    router.push(`/`);
  };

  return (
    <div >
      <GlobalSection className="my-40 ">
        <div>
          <div className="flex justify-center">
            <Image
              height={0}
              width={0}
              style={{ height: "80%", width: "30%" }}
              alt="Error"
              src={NotFound}
              className=""
            />
          </div>
          <div className="mt-6">
            <div>
              <p className="text-xl flex justify-center">
                This Page doesn`t exist or was removed!
              </p>
              <p className="text-xl flex justify-center">
                We suggest you to jump back to home.
              </p>
              <div className="w-full flex justify-center mt-4">
                <button
                  onClick={handleGoToHome}
                  className="button bg-[#f3f1ff] text-[#020887] px-5 py-2 rounded-lg font-medium"
                >
                  {" "}
                  Back to home
                </button>
              </div>
            </div>
          </div>
        </div>
      </GlobalSection>
    </div>
  );
};

export default PageNotFound;
