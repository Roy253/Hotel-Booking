import React from 'react'
import Title from './Title'
import { assets, exclusiveOffers } from '../assets/assets'

const ExclusiveOffers = () => {
  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <Title
          align="left"
          title="Exclusive Offers"
          subTitle="Limited Time Only, take advantage of these exclusive deals"
        />

        <button className="group flex items-center gap-2 font-medium text-sm cursor-pointer">
          View All Offers

          <img
            src={assets.arrowIcon}
            alt="arrow-icon"
            className="group-hover:translate-x-1 transition-all duration-200"
          />
        </button>
      </div>

      {/* Offers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {exclusiveOffers.map((item) => (
          <div
            key={item.id}
            className="relative rounded-xl overflow-hidden min-h-[250px] bg-cover bg-center text-white p-6 flex flex-col justify-between"
            style={{ backgroundImage: `url(${item.image})` }}
          >

            <div className="bg-black/40 absolute inset-0"></div>

            <div className="relative z-10">
              <p className="bg-white text-black inline-block px-3 py-1 rounded-full text-sm font-medium">
                {item.priceOff}
              </p>
            </div>

            <div className="relative z-10">
              <p className="text-2xl font-semibold">
                {item.title}
              </p>

              <p className="text-sm mt-2 text-gray-200">
                {item.description}
              </p>

              <p className="text-xs mt-3 text-gray-300">
                Expires: {item.expiryDate}
              </p>

              <button className="group mt-4 flex items-center gap-2 font-medium">
                View Offers

                <img
                  className="group-hover:translate-x-1 transition-all duration-200"
                  src={assets.arrowIcon}
                  alt="arrow-icon"
                />
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default ExclusiveOffers