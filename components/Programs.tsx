import { BookOpen, Heart, Droplets, Users, Leaf, Briefcase } from 'lucide-react'

export default function Programs() {
  const programs = [
    {
      icon: <BookOpen className="h-10 w-10" />,
      title: 'Education for All',
      description: 'Providing quality education to underprivileged children through schools, scholarships, and digital literacy programs.',
      stats: '15,000+ Children Educated',
    },
    {
      icon: <Heart className="h-10 w-10" />,
      title: 'Healthcare Initiatives',
      description: 'Mobile medical camps, health awareness campaigns, and supporting rural healthcare infrastructure.',
      stats: '500+ Medical Camps Conducted',
    },
    {
      icon: <Droplets className="h-10 w-10" />,
      title: 'Clean Water Access',
      description: 'Installing water purification systems and wells in communities lacking access to clean drinking water.',
      stats: '200+ Villages Served',
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: 'Women Empowerment',
      description: 'Vocational training, microfinance support, and leadership programs for women in rural areas.',
      stats: '5,000+ Women Trained',
    },
    {
      icon: <Leaf className="h-10 w-10" />,
      title: 'Environmental Sustainability',
      description: 'Tree plantation drives, waste management programs, and promoting renewable energy solutions.',
      stats: '100,000+ Trees Planted',
    },
    {
      icon: <Briefcase className="h-10 w-10" />,
      title: 'Livelihood Support',
      description: 'Skill development workshops and small business setup assistance for sustainable income generation.',
      stats: '2,000+ Families Supported',
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Programs</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            We run various programs focused on education, healthcare, environmental sustainability, 
            and community development to create lasting positive change.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start mb-4">
                <div className="p-3 rounded-lg bg-red-50 text-red-600 mr-4">
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{program.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-4">{program.description}</p>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm font-semibold text-red-600">{program.stats}</p>
              </div>
              
              <button className="mt-6 text-red-600 font-semibold hover:text-red-700 flex items-center">
                Learn More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors">
            View All Programs
          </button>
        </div>
      </div>
    </section>
  )
}