'use client'

import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import Image from 'next/image'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Volunteer',
      image: '/placeholder-avatar1.jpg', // Replace with actual images
      content: 'Volunteering with HelpingHands has been a life-changing experience. The impact we create together in these communities is truly inspiring.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Donor',
      image: '/placeholder-avatar2.jpg',
      content: 'I have been donating for 3 years and I can see exactly where my contributions go. The transparency and impact reports are excellent.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Priya Sharma',
      role: 'Beneficiary',
      image: '/placeholder-avatar3.jpg',
      content: 'Thanks to their education program, my children are now attending school regularly. We have hope for a better future.',
      rating: 5,
    },
    {
      id: 4,
      name: 'David Wilson',
      role: 'Corporate Partner',
      image: '/placeholder-avatar4.jpg',
      content: 'Partnering with HelpingHands for our CSR initiatives has been incredibly rewarding. Their team is professional and effective.',
      rating: 4,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
            <Quote className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stories of Impact</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from volunteers, donors, and community members about their experiences with HelpingHands.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gray-300 mr-4 flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 italic">&ldquo;{testimonial.content}&rdquo;</p>
              
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="relative bg-gray-50 rounded-xl p-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gray-300 mr-4 flex items-center justify-center text-white font-bold">
                {testimonials[currentIndex].name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-lg">{testimonials[currentIndex].name}</h4>
                <p className="text-gray-600">{testimonials[currentIndex].role}</p>
              </div>
            </div>
            
            <p className="text-gray-700 mb-4 italic">&ldquo;{testimonials[currentIndex].content}&rdquo;</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonials[currentIndex].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-white border hover:bg-gray-100"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-white border hover:bg-gray-100"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Dots indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full ${
                    index === currentIndex ? 'bg-red-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold text-center mb-8">Our Impact in Numbers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">50,000+</div>
              <p className="text-red-100">Lives Impacted</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">200+</div>
              <p className="text-red-100">Communities Served</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">5,000+</div>
              <p className="text-red-100">Active Volunteers</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">98%</div>
              <p className="text-red-100">Donor Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}