import React from 'react'
import Title from '../components/Title'
import { userBookingsDummyData } from '../assets/assets'

const MyBookings = () => {

  return (

    <div className="pt-32 px-6 md:px-16 lg:px-24 xl:px-32 min-h-screen bg-[#F6F6F6]">

      {/* Title */}
      <Title
        title="My Bookings"
        subTitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks"
        align="left"
      />

      {/* Header */}
      <div className="hidden md:grid grid-cols-[2fr_1fr_1fr] mt-16 pb-5 border-b border-gray-300 text-[#1F2937] font-medium text-lg">

        <p>Hotels</p>

        <p>Date & Timings</p>

        <p>Payment</p>

      </div>

      {/* Booking List */}
      <div className="mt-2">

        {userBookingsDummyData.map((booking, index) => (

          <div
            key={booking._id}
            className={`grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8 py-8 ${
              index !== userBookingsDummyData.length - 1
                ? 'border-b border-gray-300'
                : ''
            }`}
          >

            {/* Hotel Details */}
            <div className="flex gap-5">

              {/* Image */}
              <img
                src={booking.room.images[0]}
                alt="hotel"
                className="w-40 h-28 rounded-xl object-cover"
              />

              {/* Details */}
              <div>

                <div className="flex items-center gap-2 flex-wrap">

                  <h2 className="text-lg font-semibold text-gray-800">
                    {booking.hotel.name}
                  </h2>

                  <span className="text-sm text-gray-500">
                    ({booking.room.roomType})
                  </span>

                </div>

                <p className="text-sm text-gray-500 mt-2">
                  {booking.hotel.address}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  Guests: {booking.guests}
                </p>

                <p className="text-sm font-semibold text-gray-700 mt-2">
                  Total: ${booking.totalPrice}
                </p>

              </div>

            </div>

            {/* Dates */}
            <div className="flex flex-col gap-5 justify-center">

              <div>

                <p className="text-xs text-gray-400 uppercase">
                  Check-In
                </p>

                <p className="text-sm text-gray-700 mt-1">
                  {booking.checkInDate}
                </p>

              </div>

              <div>

                <p className="text-xs text-gray-400 uppercase">
                  Check-Out
                </p>

                <p className="text-sm text-gray-700 mt-1">
                  {booking.checkOutDate}
                </p>

              </div>

            </div>

            {/* Payment */}
            <div className="flex flex-col justify-center">

              {booking.isPaid ? (

                <div className="flex items-center gap-2">

                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />

                  <p className="text-sm font-medium text-green-600">
                    Paid
                  </p>

                </div>

              ) : (

                <div className="flex flex-col gap-3">

                  <div className="flex items-center gap-2">

                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />

                    <p className="text-sm font-medium text-red-500">
                      Unpaid
                    </p>

                  </div>

                  <button className="border border-gray-300 hover:bg-gray-100 transition px-5 py-2 rounded-full text-sm w-fit">

                    Pay now

                  </button>

                </div>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>

  )
}

export default MyBookings