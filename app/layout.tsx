import type { Metadata } from 'next'
import './globals.css'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Facebook, Instagram, Twitter, Youtube, Apple, Play } from 'lucide-react'

export const metadata: Metadata = {
  title: 'shootingwala',
  description: 'Created with v0',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="bg-gray-900 text-white shadow-lg">
          <div className="flex justify-between items-center h-16 pl-4 pr-4">
            <div className="flex items-center pl-0 ml-0">
              <Link href="/" className="pl-0 ml-0">
                <Image
                  src="/logo.png"
                  alt="Shootingwala Logo"
                  width={160}
                  height={48}
                  priority
                  style={{ height: '48px', width: 'auto', marginLeft: 0, paddingLeft: 0 }}
                />
              </Link>
            </div>
            <div className="flex items-center pr-2">
              <Link href="/login">
                <Button
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-gray-900 bg-transparent pr-2"
                >
                  Log In
                </Button>
              </Link>
            </div>
          </div>
        </nav>
        {/* Secondary Navbar */}
        <nav className="bg-gray-800 text-white">
          <div className="h-10 flex items-center pl-4 ml-0 pr-4 w-full">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium ml-0 pl-2">Indias Best Photographers Platform</span>
            </div>
            <div className="flex-1 flex justify-center items-center space-x-6">
              <Link href="/categories" className="text-white hover:text-orange-400 transition-colors text-sm font-medium">
                Categories
              </Link>
              <Link href="/photos" className="text-white hover:text-orange-400 transition-colors text-sm font-medium">
                Photos
              </Link>
            </div>
            <div className="flex items-center justify-end min-w-[160px] pr-2">
              <Link href="/download" className="text-white hover:text-orange-400 transition-colors text-sm font-medium pr-2">
                Download App
              </Link>
            </div>
          </div>
        </nav>
        {children}
        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Left Side - Contact Details */}
              <div>
                <h3 className="text-xl font-bold mb-4">ShootingWala</h3>
                <p className="text-gray-300 mb-4">Your Favorite Photographer Finder</p>
                <div className="space-y-2 text-sm text-gray-300">
                  <p className="font-semibold">Contact us to get best deals</p>
                  <div className="space-y-1">
                    <p>
                      <span className="font-semibold">For Photographer:</span>
                    </p>
                    <p>📧 info@shootingwala.in</p>
                    <p>📞 7798766666</p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <span className="font-semibold">For User:</span>
                    </p>
                    <p>📧 info@shootingwala.in</p>
                    <p>📞 7798766666</p>
                  </div>
                  <div className="mt-4">
                    <p className="font-semibold">Registered Address:</p>
                    <p>Hanuman Ward, Tujpur, Bhandara</p>
                    <p>Maharashtra - 441904</p>
                  </div>
                </div>
              </div>

              {/* Center - Social Media */}
              <div className="text-center">
                <h4 className="text-lg font-semibold mb-4">Follow us on:</h4>
                <div className="flex justify-center space-x-4 mb-6">
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    <Facebook className="w-6 h-6" />
                  </Link>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    <Instagram className="w-6 h-6" />
                  </Link>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    <Twitter className="w-6 h-6" />
                  </Link>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    <Youtube className="w-6 h-6" />
                  </Link>
                </div>
                <Link href="/studio-registration">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-lg mt-4">
                    Studio Registration
                  </Button>
                </Link>
              </div>

              {/* Right Side - App Downloads */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Get The ShootingWala App</h4>
                <div className="space-y-3">
                  <Link
                    href="#"
                    className="flex items-center space-x-3 bg-black rounded-lg px-4 py-3 hover:bg-gray-800 transition-colors"
                  >
                    <Apple className="w-8 h-8" />
                    <div>
                      <p className="text-xs text-gray-300">Download on the</p>
                      <p className="text-sm font-semibold">App Store</p>
                    </div>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center space-x-3 bg-black rounded-lg px-4 py-3 hover:bg-gray-800 transition-colors"
                  >
                    <Play className="w-8 h-8" />
                    <div>
                      <p className="text-xs text-gray-300">GET IT ON</p>
                      <p className="text-sm font-semibold">Google Play</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center">
                <span className="text-sm text-gray-300 mr-2">©2025</span>
                <Image src="/logo.png" alt="Shootingwala Logo" width={120} height={40} />
              </div>
              <p className="text-sm font-semibold text-white">Design & Developed by <span className="text-yellow-400">Swahtech</span></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
