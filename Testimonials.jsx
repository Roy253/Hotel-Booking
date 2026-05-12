import React from 'react'
import Title from './Title'
import { testimonials } from '../assets/assets'
import StarRating from './StarRating'

const Testimonials = () => {
  return (
    <div className="py-16 px-6 md:px-16 lg:px-24 bg-gray-50">

      <Title
        title="What Our Customers Say"
        subtitle="Hear from our satisfied travelers constantly sharing their experiences"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100"
          >

            <div className="flex items-center gap-4">

              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />

              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {testimonial.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {testimonial.address}
                </p>
              </div>

            </div>

            <div className="mt-4">
              <StarRating rating={testimonial.rating} />
            </div>

            <p className="text-gray-600 mt-5 leading-relaxed text-sm">
              “{testimonial.review}”
            </p>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Testimonials