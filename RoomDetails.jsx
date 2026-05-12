import React from 'react'
import { useParams } from 'react-router-dom'
import {
  roomsDummyData,
  roomCommonData,
} from '../assets/assets'

const RoomDetails = () => {

  const { id } = useParams()

  const room = roomsDummyData.find(
    (room) => room._id === id
  )

  if (!room) {
    return (
      <div className="pt-32 px-6">
        <h1 className="text-2xl font-semibold text-red-500">
          Room Not Found
        </h1>
      </div>
    )
  }

  return (

    <div className="pt-32 px-4 md:px-10 lg:px-20 xl:px-32 pb-20 bg-[#F6F6F6] min-h-screen">

      {/* Hotel Name */}
      <div>

        <div className="flex items-center gap-3 flex-wrap">

          <h1 className="text-3xl md:text-4xl font-playfair text-gray-800">
            {room.hotel.name}
          </h1>

          <div className="bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">
            Best Seller
          </div>

        </div>

        {/* Ratings */}
        <div className="flex items-center gap-3 mt-3">

          <div className="flex items-center gap-1">

            <span className="text-orange-400">★</span>
            <span className="text-orange-400">★</span>
            <span className="text-orange-400">★</span>
            <span className="text-orange-400">★</span>
            <span className="text-orange-400">★</span>

          </div>

          <p className="text-sm text-gray-500">
            200+ reviews
          </p>

        </div>

      </div>

      {/* Images */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        {/* Main Image */}
        <img
          src={room.images[0]}
          alt="room"
          className="w-full h-[380px] object-cover rounded-2xl"
        />

        {/* Side Images */}
        <div className="grid grid-cols-2 gap-4">

          {room.images.slice(1).map((image, index) => (

            <img
              key={index}
              src={image}
              alt="room-img"
              className="w-full h-[180px] object-cover rounded-2xl"
            />

          ))}

          <img
            src={room.images[0]}
            alt="room-img"
            className="w-full h-[180px] object-cover rounded-2xl"
          />

        </div>

      </div>

      {/* Booking Section */}
      <div className="bg-white shadow-md rounded-2xl p-4 md:p-6 mt-10 flex flex-col lg:flex-row items-center justify-between gap-6 border border-gray-100">

        {/* Left Inputs */}
        <div className="flex flex-col md:flex-row items-center w-full lg:w-auto">

          {/* Check In */}
          <div className="px-6 py-2 border-b md:border-b-0 md:border-r border-gray-300 w-full md:w-auto">

            <p className="text-gray-800 font-medium">
              Check-In
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Add date
            </p>

          </div>

          {/* Check Out */}
          <div className="px-6 py-2 border-b md:border-b-0 md:border-r border-gray-300 w-full md:w-auto">

            <p className="text-gray-800 font-medium">
              Check-Out
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Add date
            </p>

          </div>

          {/* Guests */}
          <div className="px-6 py-2 w-full md:w-auto">

            <p className="text-gray-800 font-medium">
              Guests
            </p>

            <p className="text-sm text-gray-400 mt-1">
              2 guests
            </p>

          </div>

        </div>

        {/* Button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl transition w-full lg:w-auto">

          Check Availability

        </button>

      </div>

      {/* Room Features */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-10">

        <div className="flex flex-col gap-6">

          {roomCommonData.map((item, index) => (

            <div
              key={index}
              className="flex items-start gap-4"
            >

              <img
                src={item.icon}
                alt="icon"
                className="w-6 h-6 mt-1"
              />

              <div>

                <h3 className="font-semibold text-gray-800">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Description */}
      <div className="mt-10">

        <p className="text-gray-500 leading-7 text-sm max-w-5xl">
          Guests will be allocated on the ground floor according to availability.
          You get a comfortable stay with premium facilities and modern interiors.
          Experience world-class hospitality and luxury amenities designed for a memorable stay.
        </p>

      </div>

      {/* Map */}
      <div className="mt-12">

        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Location on map
        </h2>

        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.8822075738!2d-118.74138619362661!3d34.02003923249352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7b84f6a5f0d%3A0x4fdf7b8c4c0b8f90!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1716031871457!5m2!1sen!2sus"
          className="w-full h-[350px] rounded-2xl border-0"
          loading="lazy"
          allowFullScreen
        />

      </div>

      {/* Host */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6">

        <div className="flex items-center gap-4">

          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="host"
            className="w-16 h-16 rounded-full object-cover"
          />

          <div>

            <div className="flex items-center gap-2">

              <h3 className="font-semibold text-gray-800">
                Hosted by Emma Rodriguez
              </h3>

              <span className="text-orange-400 text-sm">
                ★ 4.9
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-1">
              Response time: 10 mins
            </p>

          </div>

        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">

          Contact Now

        </button>

      </div>

    </div>

  )
}

export default RoomDetails