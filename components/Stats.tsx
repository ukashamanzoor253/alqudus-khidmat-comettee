// components/Stats.tsx
import { Users, School, Heart, Globe } from 'lucide-react'

export default function Stats() {
  const stats = [
    { icon: <Users />, value: '50,000+', label: 'People Helped' },
    { icon: <School />, value: '200+', label: 'Schools Built' },
    { icon: <Heart />, value: '15,000+', label: 'Medical Camps' },
    { icon: <Globe />, value: '25+', label: 'Countries' },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 flex justify-center text-red-600">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}