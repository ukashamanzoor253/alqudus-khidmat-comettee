import { Users, Target, Award, Globe } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: <Users className="h-12 w-12 text-red-600" />,
      title: 'Community First',
      description: 'We prioritize community needs and involve local stakeholders in decision-making.',
    },
    {
      icon: <Target className="h-12 w-12 text-red-600" />,
      title: 'Sustainable Impact',
      description: 'We focus on long-term solutions that create lasting change.',
    },
    {
      icon: <Award className="h-12 w-12 text-red-600" />,
      title: 'Transparency',
      description: 'We maintain open books and regularly report on our progress and impact.',
    },
    {
      icon: <Globe className="h-12 w-12 text-red-600" />,
      title: 'Global Perspective',
      description: 'We collaborate with international partners to bring best practices.',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">About HelpingHands</h1>
        <p className="mx-auto mb-12 max-w-3xl text-lg text-gray-600">
          Founded in 2010, HelpingHands is a non-profit organization dedicated to empowering
          underserved communities through education, healthcare, and sustainable development.
        </p>
      </div>

      <div className="mb-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Our Mission & Vision</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-white p-8 shadow-lg">
            <h3 className="mb-4 text-2xl font-bold text-red-600">Our Mission</h3>
            <p className="text-gray-700">
              To create sustainable change in underserved communities by providing access to
              quality education, healthcare, and economic opportunities.
            </p>
          </div>
          <div className="rounded-lg bg-white p-8 shadow-lg">
            <h3 className="mb-4 text-2xl font-bold text-red-600">Our Vision</h3>
            <p className="text-gray-700">
              A world where every individual has the opportunity to thrive, regardless of
              their background or circumstances.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Our Values</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <div
              key={index}
              className="rounded-lg bg-white p-6 text-center shadow-md transition-transform hover:scale-105"
            >
              <div className="mb-4 flex justify-center">{value.icon}</div>
              <h3 className="mb-3 text-xl font-bold">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}