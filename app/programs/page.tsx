import { BookOpen, Heart, Droplets, Users, Leaf, Briefcase, Target, Calendar, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function ProgramsPage() {
  const programs = [
    {
      icon: <BookOpen className="h-10 w-10" />,
      title: 'Education for All',
      description: 'Providing quality education to underprivileged children through schools, scholarships, and digital literacy programs.',
      impact: '15,000+ Children Educated',
      duration: 'Ongoing',
      location: 'Rural Areas',
      link: '/programs/education',
    },
    {
      icon: <Heart className="h-10 w-10" />,
      title: 'Healthcare Initiatives',
      description: 'Mobile medical camps, health awareness campaigns, and supporting rural healthcare infrastructure.',
      impact: '500+ Medical Camps Conducted',
      duration: 'Ongoing',
      location: 'Multiple States',
      link: '/programs/healthcare',
    },
    {
      icon: <Droplets className="h-10 w-10" />,
      title: 'Clean Water Access',
      description: 'Installing water purification systems and wells in communities lacking access to clean drinking water.',
      impact: '200+ Villages Served',
      duration: '2015 - Present',
      location: 'Water-scarce Regions',
      link: '/programs/clean-water',
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: 'Women Empowerment',
      description: 'Vocational training, microfinance support, and leadership programs for women in rural areas.',
      impact: '5,000+ Women Trained',
      duration: 'Ongoing',
      location: 'Urban & Rural',
      link: '/programs/women-empowerment',
    },
    {
      icon: <Leaf className="h-10 w-10" />,
      title: 'Environmental Sustainability',
      description: 'Tree plantation drives, waste management programs, and promoting renewable energy solutions.',
      impact: '100,000+ Trees Planted',
      duration: 'Annual Campaigns',
      location: 'Nationwide',
      link: '/programs/environment',
    },
    {
      icon: <Briefcase className="h-10 w-10" />,
      title: 'Livelihood Support',
      description: 'Skill development workshops and small business setup assistance for sustainable income generation.',
      impact: '2,000+ Families Supported',
      duration: '6-month Programs',
      location: 'Rural Communities',
      link: '/programs/livelihood',
    },
  ]

  const upcomingEvents = [
    {
      title: 'Health Camp in Rural Village',
      date: 'March 15, 2024',
      location: 'Rajasthan',
      description: 'Free medical checkup and medicine distribution',
    },
    {
      title: 'Digital Literacy Workshop',
      date: 'March 22, 2024',
      location: 'Delhi',
      description: 'Computer training for underprivileged youth',
    },
    {
      title: 'Tree Plantation Drive',
      date: 'April 5, 2024',
      location: 'Multiple Cities',
      description: 'Join our annual environmental conservation effort',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover how we&apos;re making a difference through sustainable, community-focused initiatives
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Programs Grid */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Active Programs</h2>
              <p className="text-gray-600">
                Explore our current initiatives and their impact
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                href="/get-involved"
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700"
              >
                Get Involved
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <div className="p-3 rounded-lg bg-red-50 text-red-600 mr-4">
                      {program.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{program.title}</h3>
                      <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {program.duration}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {program.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{program.description}</p>

                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <Target className="w-5 h-5 text-red-600 mr-2" />
                      <span className="font-semibold">Impact:</span>
                      <span className="ml-2">{program.impact}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <Link
                      href={program.link}
                      className="text-red-600 font-semibold hover:text-red-700 flex items-center"
                    >
                      Learn More
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                    <Link
                      href="/donate"
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 text-sm font-semibold"
                    >
                      Support This Program
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="border rounded-lg p-6 hover:border-red-300 transition-colors">
                <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-2" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-2" />
                    {event.location}
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{event.description}</p>
                <button className="w-full py-2 border border-red-600 text-red-600 rounded-full hover:bg-red-50">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Program Statistics */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Program Impact Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-red-600 mb-2">50K+</div>
              <div className="text-gray-600">Total Beneficiaries</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-red-600 mb-2">25+</div>
              <div className="text-gray-600">Active Projects</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-red-600 mb-2">15+</div>
              <div className="text-gray-600">Partner Organizations</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-red-600 mb-2">98%</div>
              <div className="text-gray-600">Program Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}