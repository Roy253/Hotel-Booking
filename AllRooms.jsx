import React from 'react'
import { useNavigate } from 'react-router-dom'
import { roomsDummyData } from '../assets/assets'

const AllRooms = () => {

  const navigate = useNavigate()

  return (
    <div className="pt-32 px-4 md:px-10 lg:px-20 xl:px-32 bg-[#F8F8F8] min-h-screen">

      <div className="flex flex-col lg:flex-row gap-10 items-start">

        {/* Left Section */}
        <div className="flex-1">

          {/* Heading */}
          <div>

            <h1 className="text-3xl md:text-4xl font-playfair text-gray-800">
              Hotel Rooms
            </h1>

            <p className="text-gray-500 text-sm md:text-base mt-2 max-w-2xl">
              Take advantage of our limited-time offers and special packages
              to enhance your stay and create unforgettable memories.
            </p>

          </div>

          {/* Rooms List */}
          <div className="mt-10 flex flex-col gap-8">

            {roomsDummyData.map((room) => (

              <div
                key={room._id}
                onClick={() => navigate(`/rooms/${room._id}`)}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-lg transition duration-300 flex flex-col md:flex-row gap-5 cursor-pointer"
              >

                {/* Room Image */}
                <img
                  src={room.images[0]}
                  alt="room-img"
                  className="w-full md:w-72 h-52 object-cover rounded-xl"
                />

                {/* Room Details */}
                <div className="flex flex-col justify-between flex-1">

                  <div>

                    {/* City */}
                    <p className="text-sm text-gray-400">
                      {room.hotel.city}
                    </p>

                    {/* Hotel Name */}
                    <h2 className="text-2xl font-semibold text-gray-800 mt-1">
                      {room.hotel.name}
                    </h2>

                    {/* Ratings */}
                    <div className="flex items-center gap-3 mt-3">

                      <div className="flex items-center gap-1">

                        <span className="text-orange-400 text-lg">★</span>
                        <span className="text-orange-400 text-lg">★</span>
                        <span className="text-orange-400 text-lg">★</span>
                        <span className="text-orange-400 text-lg">★</span>
                        <span className="text-orange-400 text-lg">★</span>

                      </div>

                      <div className="bg-orange-100 text-orange-600 text-xs font-semibold px-2.5 py-1 rounded-full">
                        4.9
                      </div>

                      <p className="text-sm text-gray-500">
                        200+ reviews
                      </p>

                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-2 mt-5">

                      {room.amenities.map((item, index) => (
                        <span
                          key={index}
                          className="text-xs border border-gray-300 px-3 py-1 rounded-full text-gray-600 bg-gray-50"
                        >
                          {item}
                        </span>
                      ))}

                    </div>

                  </div>

                  {/* Bottom */}
                  <div className="flex items-center justify-between mt-6">

                    <p className="text-2xl font-semibold text-gray-800">

                      ${room.pricePerNight}

                      <span className="text-sm text-gray-500 font-normal">
                        /night
                      </span>

                    </p>

                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm transition">

                      Book Now

                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  )
}

export default AllRooms