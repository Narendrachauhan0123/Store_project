"use client";

import { SomethingWrong } from "@Image/index";
import GlobalSection from "@components/globalSection";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  const router = useRouter();
  const handleGoToHome = () => {
    router.push(`/`);
  };

  const handleRefresh = () => {
    router.refresh()
  }

  return (
    <html>
      <body>
        <div>
          <GlobalSection className="my-40 ">
            <div>
              <div className="flex justify-center">
                <Image
                  height={0}
                  width={0}
                  style={{ height: "80%", width: "30%" }}
                  alt="Error"
                  src={SomethingWrong}
                  className=""
                />
              </div>
              <div className="mt-6">
                <div>
                  <p className="text-xl flex justify-center">
                    Something has went wrong!!
                  </p>
                  <p className="text-xl flex justify-center">
                    We suggest you to jump back to home or refresh the page!
                  </p>
                  <div className="w-full flex justify-center mt-4 gap-4">
                    <button
                      onClick={handleGoToHome}
                      className="button bg-[#f3f1ff] text-[#020887] px-5 py-2 rounded-lg font-medium"
                    >
                      {" "}
                      Back to home
                    </button>

                    <button
                      onClick={handleRefresh}
                      className="button bg-[#f3f1ff] text-[#020887] px-5 py-2 rounded-lg font-medium"
                    >
                      {" "}
                      Refresh page
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </GlobalSection>
        </div>
      </body>
    </html>
  );
}
