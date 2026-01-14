'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactType: 'general',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const contactTypes = [
    { id: 'general', label: 'General Inquiry' },
    { id: 'donation', label: 'Donation Related' },
    { id: 'volunteer', label: 'Volunteer Opportunity' },
    { id: 'partnership', label: 'Partnership Inquiry' },
    { id: 'media', label: 'Media Inquiry' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      contactType: 'general',
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'Email Us',
      details: ['info@helpinghands.org', 'support@helpinghands.org'],
      description: 'We respond within 24 hours',
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 98765 43211'],
      description: 'Monday to Friday, 9 AM to 6 PM',
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Visit Us',
      details: ['123 Charity Street', 'Social Service District', 'City - 110001', 'India'],
      description: 'By appointment only',
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Office Hours',
      details: ['Monday - Friday: 9 AM - 6 PM', 'Saturday: 10 AM - 4 PM', 'Sunday: Closed'],
      description: 'Emergency contacts available',
    },
  ]

  const regionalOffices = [
    {
      city: 'Mumbai',
      address: '456 Marine Drive, Mumbai - 400001',
      phone: '+91 98765 43212',
      email: 'mumbai@helpinghands.org',
    },
    {
      city: 'Bangalore',
      address: '789 Tech Park, Bangalore - 560001',
      phone: '+91 98765 43213',
      email: 'bangalore@helpinghands.org',
    },
    {
      city: 'Kolkata',
      address: '321 Heritage Lane, Kolkata - 700001',
      phone: '+91 98765 43214',
      email: 'kolkata@helpinghands.org',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Get in touch with our team. We&apos;re here to help and answer any questions you may have.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <MessageSquare className="h-8 w-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold">Send us a Message</h2>
              </div>

              {isSubmitted ? (
                <div className="p-6 bg-green-50 rounded-lg text-center">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent Successfully!</h3>
                  <p className="text-green-700">
                    Thank you for contacting us. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Type */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">What would you like to discuss?</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      {contactTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, contactType: type.id }))}
                          className={`p-3 rounded-lg border text-sm ${formData.contactType === type.id
                              ? 'border-purple-600 bg-purple-50 text-purple-700'
                              : 'border-gray-200 hover:border-purple-300'
                            }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full pl-10 p-3 border rounded-lg focus:border-purple-600 focus:outline-none"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full pl-10 p-3 border rounded-lg focus:border-purple-600 focus:outline-none"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full pl-10 p-3 border rounded-lg focus:border-purple-600 focus:outline-none"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg focus:border-purple-600 focus:outline-none"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full p-3 border rounded-lg focus:border-purple-600 focus:outline-none"
                      placeholder="Tell us how we can assist you..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 flex items-center justify-center"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-start mb-4">
                    <div className="p-3 rounded-lg bg-purple-50 text-purple-600 mr-4">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-700">{detail}</p>
                        ))}
                      </div>
                      <p className="text-sm text-gray-500 mt-2">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media Links */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="p-3 bg-gray-100 rounded-lg hover:bg-purple-50 hover:text-purple-600 transition-colors"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Regional Offices */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Regional Offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {regionalOffices.map((office, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">{office.city} Office</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{office.address}</p>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-purple-600 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">{office.phone}</p>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-purple-600 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">{office.email}</p>
                  </div>
                </div>
                <button className="w-full mt-6 py-2 border border-purple-600 text-purple-600 rounded-full hover:bg-purple-50">
                  Contact This Office
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Find Us on Map</h2>
          <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <p className="text-gray-600">Interactive map would appear here</p>
              <p className="text-sm text-gray-500 mt-2">
                123 Charity Street, Social Service District, City - 110001, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}