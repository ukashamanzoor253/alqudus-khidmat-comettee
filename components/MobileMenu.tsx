import Link from 'next/link'

const mobileNavItems = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Programs', href: '/programs' },
  { name: 'Get Involved', href: '/get-involved' },
  { name: 'Donate', href: '/donate' },
  { name: 'Contact', href: '/contact' },
]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <div className="md:hidden">
      <div className="bg-white px-4 pb-6 pt-2 shadow-lg">
        <div className="space-y-4">
          {mobileNavItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block py-2 text-lg font-medium text-gray-700 hover:text-red-600"
              onClick={onClose}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/donate"
            className="mt-4 block rounded-full bg-red-600 px-6 py-3 text-center font-semibold text-white hover:bg-red-700"
            onClick={onClose}
          >
            Donate Now
          </Link>
        </div>
      </div>
    </div>
  )
}