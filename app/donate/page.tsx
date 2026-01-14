'use client'

import { useState } from 'react'
import { CreditCard, Building, Heart, Shield, Gift, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function DonatePage() {
  const [donationAmount, setDonationAmount] = useState('')
  const [donationType, setDonationType] = useState('one-time')
  const [selectedProgram, setSelectedProgram] = useState('general')

  const donationOptions = [500, 1000, 2000, 5000, 10000]
  const programs = [
    { id: 'general', name: 'Where Most Needed', description: 'Support our most urgent initiatives' },
    { id: 'education', name: 'Education for All', description: 'Help children get quality education' },
    { id: 'healthcare', name: 'Healthcare', description: 'Support medical camps and clinics' },
    { id: 'environment', name: 'Environment', description: 'Tree plantation and conservation' },
    { id: 'women', name: 'Women Empowerment', description: 'Vocational training and support' },
  ]

  const donationTypes = [
    { id: 'one-time', label: 'One-time Donation' },
    { id: 'monthly', label: 'Monthly Donation' },
    { id: 'yearly', label: 'Yearly Donation' },
  ]

  const impactExamples = [
    { amount: '₹500', impact: 'Provides school supplies for 5 children' },
    { amount: '₹1,000', impact: 'Supports one medical checkup camp' },
    { amount: '₹2,000', impact: 'Plants 20 trees and maintains them for a year' },
    { amount: '₹5,000', impact: 'Sponsors vocational training for one woman' },
    { amount: '₹10,000', impact: 'Supports clean water access for a family' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Make a Donation</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Your contribution can transform lives and create lasting change in communities.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Donation Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Make Your Donation</h2>

              {/* Donation Type */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Select Donation Type</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {donationTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setDonationType(type.id)}
                      className={`p-4 rounded-lg border-2 ${donationType === type.id
                          ? 'border-green-600 bg-green-50 text-green-700'
                          : 'border-gray-200 hover:border-green-300'
                        }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Select Amount</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                  {donationOptions.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setDonationAmount(amount.toString())}
                      className={`p-4 rounded-lg border-2 ${donationAmount === amount.toString()
                          ? 'border-green-600 bg-green-50 text-green-700'
                          : 'border-gray-200 hover:border-green-300'
                        }`}
                    >
                      ₹{amount.toLocaleString()}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <input
                    type="number"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    placeholder="Enter custom amount"
                    className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                  />
                  <span className="absolute right-4 top-4 text-gray-500">₹</span>
                </div>
              </div>

              {/* Program Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Choose Where to Direct Your Donation</h3>
                <div className="space-y-3">
                  {programs.map((program) => (
                    <div
                      key={program.id}
                      onClick={() => setSelectedProgram(program.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer ${selectedProgram === program.id
                          ? 'border-green-600 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                        }`}
                    >
                      <div className="flex items-start">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 mt-1 ${selectedProgram === program.id ? 'border-green-600 bg-green-600' : 'border-gray-300'
                          }`}>
                          {selectedProgram === program.id && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold">{program.name}</h4>
                          <p className="text-gray-600 text-sm">{program.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donor Info */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Your Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="p-3 border rounded-lg focus:border-green-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="p-3 border rounded-lg focus:border-green-600 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="p-3 border rounded-lg focus:border-green-600 focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="p-3 border rounded-lg focus:border-green-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Button */}
              <button className="w-full py-4 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-700 flex items-center justify-center">
                <CreditCard className="w-6 h-6 mr-2" />
                Proceed to Payment
              </button>

              <p className="text-center text-gray-600 text-sm mt-4">
                Your donation is secure and tax-deductible
              </p>
            </div>
          </div>

          {/* Right Column: Info & Impact */}
          <div className="space-y-8">
            {/* Impact Examples */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
                Your Impact
              </h3>
              <div className="space-y-4">
                {impactExamples.map((example, index) => (
                  <div key={index} className="p-4 bg-green-50 rounded-lg">
                    <div className="font-bold text-green-700">{example.amount}</div>
                    <div className="text-gray-700">{example.impact}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Why Donate to Us?</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Shield className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Transparent & Accountable</h4>
                    <p className="text-gray-600 text-sm">Regular impact reports and financial transparency</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Heart className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Maximum Impact</h4>
                    <p className="text-gray-600 text-sm">90% of donations go directly to programs</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Gift className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Tax Benefits</h4>
                    <p className="text-gray-600 text-sm">Donations are 80G tax exempt under Indian law</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Ways to Donate */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Other Ways to Give</h3>
              <div className="space-y-3">
                <Link
                  href="/donate/corporate"
                  className="flex items-center p-3 border rounded-lg hover:border-green-300"
                >
                  <Building className="w-5 h-5 mr-3 text-gray-600" />
                  <div>
                    <div className="font-semibold">Corporate Giving</div>
                    <div className="text-sm text-gray-600">CSR partnerships and matching gifts</div>
                  </div>
                </Link>
                <Link
                  href="/donate/planned"
                  className="flex items-center p-3 border rounded-lg hover:border-green-300"
                >
                  <Gift className="w-5 h-5 mr-3 text-gray-600" />
                  <div>
                    <div className="font-semibold">Planned Giving</div>
                    <div className="text-sm text-gray-600">Legacy gifts and bequests</div>
                  </div>
                </Link>
                <Link
                  href="/donate/in-kind"
                  className="flex items-center p-3 border rounded-lg hover:border-green-300"
                >
                  <Heart className="w-5 h-5 mr-3 text-gray-600" />
                  <div>
                    <div className="font-semibold">In-Kind Donations</div>
                    <div className="text-sm text-gray-600">Material goods and services</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: 'Is my donation tax-deductible?',
                a: 'Yes, all donations to HelpingHands are tax-deductible under Section 80G of the Income Tax Act.',
              },
              {
                q: 'How will I receive my tax receipt?',
                a: 'We email tax receipts immediately after your donation is processed.',
              },
              {
                q: 'What percentage of my donation goes to programs?',
                a: '90% of every donation goes directly to our programs, with only 10% covering administrative costs.',
              },
              {
                q: 'Can I set up recurring donations?',
                a: 'Yes, you can choose monthly or yearly recurring donations during the donation process.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow">
                <h3 className="font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}