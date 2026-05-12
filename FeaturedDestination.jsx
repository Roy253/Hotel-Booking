import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeaturedDestination = () => {

  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">

      <Title
        title="Featured Destinations"
        subtitle="Explore our most popular destinations"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {roomsDummyData.slice(0, 4).map((room, index) => (
          <HotelCard
            key={room._id}
            room={room}
            index={index}
          />
        ))}

      </div>

      <button
        onClick={() => {
          navigate('/rooms')
          scrollTo(0, 0)
        }}
        className="self-center px-6 py-2 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-100"
      >
        View All Destinations
      </button>

    </div>
  )
}

export default FeaturedDestination