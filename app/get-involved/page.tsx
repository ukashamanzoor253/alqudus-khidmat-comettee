import { Users, Calendar, Briefcase, Heart, Mail, Target, Award } from 'lucide-react'
import Link from 'next/link'

export default function GetInvolvedPage() {
  const volunteerRoles = [
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Field Volunteer',
      description: 'Work directly in communities on education, healthcare, and development projects.',
      commitment: '4-8 hours/week',
      location: 'On-site',
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: 'Professional Services',
      description: 'Offer your professional skills in marketing, IT, accounting, or legal services.',
      commitment: 'Flexible',
      location: 'Remote/On-site',
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Event Volunteer',
      description: 'Help organize and run fundraising events, awareness campaigns, and community activities.',
      commitment: 'Event-based',
      location: 'Various Locations',
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: 'Virtual Volunteer',
      description: 'Support our mission remotely through content creation, social media, or data entry.',
      commitment: 'Flexible hours',
      location: 'Remote',
    },
  ]

  const partnershipTypes = [
    {
      title: 'Corporate Partnerships',
      description: 'Align your CSR initiatives with our impactful programs.',
      benefits: ['Brand Visibility', 'Employee Engagement', 'Tax Benefits'],
    },
    {
      title: 'NGO Collaborations',
      description: 'Partner with us for larger impact and shared resources.',
      benefits: ['Resource Sharing', 'Joint Funding', 'Knowledge Exchange'],
    },
    {
      title: 'Academic Institutions',
      description: 'Collaborate on research, internships, and community projects.',
      benefits: ['Research Opportunities', 'Student Placements', 'Field Studies'],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get Involved</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Join our community of changemakers. Your time, skills, and passion can transform lives.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Volunteer Opportunities */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Volunteer Opportunities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Whether you can spare a few hours or want to make a long-term commitment, we have a role for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {volunteerRoles.map((role, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="p-3 rounded-lg bg-blue-50 text-blue-600 w-fit mb-4">
                  {role.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{role.title}</h3>
                <p className="text-gray-600 mb-4">{role.description}</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    Commitment: {role.commitment}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Target className="w-4 h-4 mr-2" />
                    Location: {role.location}
                  </div>
                </div>
                <button className="w-full py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-50"
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Volunteer Coordinator
            </Link>
          </div>
        </div>

        {/* Partnership Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Partnership Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {partnershipTypes.map((partnership, index) => (
              <div key={index} className="border rounded-lg p-6 hover:border-blue-300 transition-colors">
                <h3 className="text-xl font-bold mb-4">{partnership.title}</h3>
                <p className="text-gray-600 mb-6">{partnership.description}</p>
                <div>
                  <h4 className="font-semibold mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {partnership.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center">
                        <Award className="w-4 h-4 text-blue-600 mr-2" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="w-full mt-6 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50">
                  Explore Partnership
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-6">
              Interested in partnering with us? Let&apos;s create meaningful impact together.
            </p>
            <Link
              href="/contact?type=partnership"
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700"
            >
              Request Partnership Info
            </Link>
          </div>
        </div>

        {/* Why Volunteer Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Volunteer With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Make Real Impact</h3>
              <p className="text-gray-600">
                See your efforts translate into tangible change in communities.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Join a Community</h3>
              <p className="text-gray-600">
                Connect with like-minded individuals passionate about social change.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Skill Development</h3>
              <p className="text-gray-600">
                Gain valuable experience and develop new skills in a supportive environment.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-green-500 to-green-700 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of volunteers who are already creating positive change in communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 bg-white text-green-700 font-bold rounded-full hover:bg-gray-100"
            >
              Become a Volunteer
            </Link>
            <Link
              href="/programs"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-green-700"
            >
              Explore Programs First
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}