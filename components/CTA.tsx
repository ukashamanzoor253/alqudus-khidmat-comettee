import Link from 'next/link'
import { HandHeart, Mail, Calendar, DollarSign } from 'lucide-react'

export default function CTA() {
  const ctaOptions = [
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: 'Make a Donation',
      description: 'Support our programs with a one-time or monthly donation.',
      buttonText: 'Donate Now',
      link: '/donate',
      color: 'bg-red-600 hover:bg-red-700',
    },
    {
      icon: <HandHeart className="h-8 w-8" />,
      title: 'Become a Volunteer',
      description: 'Join our team and make a direct impact in communities.',
      buttonText: 'Volunteer Today',
      link: '/get-involved',
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: 'Partner With Us',
      description: 'Corporate partnerships and NGO collaborations welcome.',
      buttonText: 'Contact Us',
      link: '/contact',
      color: 'bg-green-600 hover:bg-green-700',
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: 'Attend Events',
      description: 'Join our fundraising events and community activities.',
      buttonText: 'View Events',
      link: '/events',
      color: 'bg-purple-600 hover:bg-purple-700',
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Every contribution matters. Choose how you&apos;d like to get involved and be part of the change.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ctaOptions.map((option, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-gray-50 text-gray-700 mr-4">
                  {option.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{option.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6">{option.description}</p>
              
              <Link
                href={option.link}
                className={`${option.color} text-white font-semibold py-3 px-6 rounded-full inline-flex items-center justify-center w-full transition-colors`}
              >
                {option.buttonText}
              </Link>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-2xl p-8 md:p-12 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-8 md:mb-0 md:mr-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">Stay Updated</h3>
              <p className="text-red-100">
                Subscribe to our newsletter for impact stories, event updates, and ways to help.
              </p>
            </div>
            
            <div className="w-full md:w-auto">
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 py-3 rounded-full text-gray-900 placeholder-gray-500 flex-grow min-w-[250px] focus:outline-none focus:ring-2 focus:ring-white"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-sm text-red-200 mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <Link
            href="/annual-report"
            className="px-6 py-2 border-2 border-red-600 text-red-600 font-semibold rounded-full hover:bg-red-50 transition-colors"
          >
            View Annual Report
          </Link>
          <Link
            href="/transparency"
            className="px-6 py-2 border-2 border-red-600 text-red-600 font-semibold rounded-full hover:bg-red-50 transition-colors"
          >
            Financial Transparency
          </Link>
          <Link
            href="/careers"
            className="px-6 py-2 border-2 border-red-600 text-red-600 font-semibold rounded-full hover:bg-red-50 transition-colors"
          >
            Career Opportunities
          </Link>
          <Link
            href="/faq"
            className="px-6 py-2 border-2 border-red-600 text-red-600 font-semibold rounded-full hover:bg-red-50 transition-colors"
          >
            FAQs
          </Link>
        </div>
      </div>
    </section>
  )
}