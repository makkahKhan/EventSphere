import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-neutral text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Branding */}
          <div>
            <h2 className="text-2xl font-bold text-yellow-500">EventSphere</h2>
            <p className="text-base mt-2 max-w-xs mx-auto md:mx-0">
              We create unforgettable event experiences that inspire, connect,
              and celebrate moments. Your vision, our execution.
            </p>
          </div>

          {/* About Text */}
          <div>
            <p className="text-base">
              From corporate gatherings to cultural festivals, we deliver
              innovative solutions and seamless coordination.
              <span className="block mt-2">
                Let’s make your next event extraordinary!
              </span>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-end space-x-6">
            <a href="#" className="text-blue-500 text-2xl hover:scale-110 transition-transform">
              <FaFacebookF />
            </a>
            <a href="#" className="text-blue-400 text-2xl hover:scale-110 transition-transform">
              <FaTwitter />
            </a>
            <a href="#" className="text-pink-500 text-2xl hover:scale-110 transition-transform">
              <FaInstagram />
            </a>
            <a href="#" className="text-blue-600 text-2xl hover:scale-110 transition-transform">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} EventSphere. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
