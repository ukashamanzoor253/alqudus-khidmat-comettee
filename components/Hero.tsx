// components/Hero.tsx
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-red-600 to-red-800 text-white">
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="mb-6 text-4xl font-bold md:text-6xl">
          Empowering Communities, Changing Lives
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-xl">
          Join us in our mission to create sustainable change through education,
          healthcare, and community development.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/donate"
            className="rounded-full bg-white px-8 py-3 font-bold text-red-600 hover:bg-gray-100"
          >
            Donate Now
          </Link>
          <Link
            href="/get-involved"
            className="rounded-full border-2 border-white px-8 py-3 font-bold hover:bg-white hover:text-red-600"
          >
            Volunteer
          </Link>
        </div>
      </div>
    </section>
  )
}