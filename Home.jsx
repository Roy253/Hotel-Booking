import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testimonials from '../components/Testimonials'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <>
      <Hero />

      <div className="px-6 md:px-16 lg:px-24 py-10">
        <FeaturedDestination />

        <div className="mt-12">
          <ExclusiveOffers />
        </div>

        <div className="mt-12">
          <Testimonials />
        </div>
        <div className="mt-12">
          <NewsLetter />
        </div>
      </div>
    </>
  )
}

export default Home