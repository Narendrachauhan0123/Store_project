import Button from "@components/customButton";
import GlobalSection from "@components/globalSection";
import { Call } from "@public/icons";
import { FooterImage } from "@public/images";
import Image from "next/image";

const FooterSection = () => {
  return (
    <GlobalSection className=" footer-section-shadow border !h-fit  border-[#EFEFEF] rounded-xl bg-white  relative top-6">
      <div className="py-10  px-4 md:px-8 lg:px-12 grid md:grid-cols-[70%_30%] lg:grid-cols-[50%_50%]">
        <div className="h-fit ">
          <h2 className="text-lg md:text-2xl xl:text-4xl font-semibold">
            Ask Questions,{" "}
            <span className="text-[#888888]">get help go beyond.</span>
          </h2>
          <p className="mt-5 w-full md:w-10/12 lg:w-11/12 xl:w-9/12 text-[#3C4852]">
            Our experts can answer all your questions regarding any Khan Global
            books over a phone call.
          </p>

          <div className="flex mt-5 divide-x-2">
            {/* <Button name="Get a call from us" type="filled" className=" lg:py-2 px-6 rounded-md text-xs lg:text-sm font-bold mr-5" /> */}

            <div className=" pl-5">
              <p className="text-[#7A8B94] font-extrabold">Call us</p>
              <div className="flex items-center">
                <Call />
                <span className="ml-2 text-[#3C4852] font-extrabold text-xs md:text-sm lg:text-lg">+91 8757354880</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden md:flex justify-end h-56  ">
          <Image
            alt="footer-image"
            src={FooterImage}
            width={0}
            height={0}
            className="w-11/12 lg:w-1/2 h-full "
          />
        </div>
      </div>
    </GlobalSection>
  );
};

export default FooterSection;
