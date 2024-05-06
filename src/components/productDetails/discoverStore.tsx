import React from 'react'
import StaticDataCard from '@components/cards/staticDataCard'
import {  Delivery, NeedHelp, ReturnPolicy } from "@Icons/index";

const DiscoverStore = () => {

    const DISCOVER_STORE = [
        {
          title: "Delivery Time ",
          link:"/",
          icon: <Delivery />,
        },
        {
          title: "Return Policy",
          link:"/",
          icon: <ReturnPolicy />,
        },
        {
          title: "Need Help",
          link:"/",
          icon: <NeedHelp />,
        },
      ];


  return (
    <div>
        <div className="w-11/12 md:w-7/12 text-center mx-auto ">
          <h1 className="text-[#3D2F2F] font-bold text-4xl ">Discover Store</h1>
          <p className="text-black text-xl opacity-60 mt-5">
          Explore our wide range of books and experience the joy of reading.
          </p>
        </div>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-16">
          {DISCOVER_STORE.map((offers, index) => (
            <div key={index} className="col-span-1">
              <StaticDataCard
                title={offers.title}
                icon={offers.icon}
                link={offers.link}
                width="w-10/12"
              />
            </div>
          ))}
        </div>
      </div>
  )
}

export default DiscoverStore