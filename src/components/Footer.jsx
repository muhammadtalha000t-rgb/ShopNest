
import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowRight } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#191919] text-white mt-16">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Section */}
          <div>
            <Link to="/" className="text-3xl font-serif font-bold">
              Shop<span className="text-[#B69A65]">Nest.</span>
            </Link>

            <p className="text-gray-400 leading-7 mt-5 max-w-xs">
              Discover timeless essentials, premium accessories
              and modern lifestyle products. Shop better, live better.
            </p>

            <div className="flex gap-4 mt-6">
             

            

              <a href="mailto:support@shopnest.com" aria-label="Email" className="text-gray-400 hover:text-[#B69A65] transition">
                <Mail size={21} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <Link to="/" className="hover:text-[#B69A65] transition">Home</Link>
              <Link to="/product" className="hover:text-[#B69A65] transition">Shop</Link>
              <Link to="/about" className="hover:text-[#B69A65] transition">About Us</Link>
              <Link to="/contactus" className="hover:text-[#B69A65] transition">Contact Us</Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">
              Customer Service
            </h3>

            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <Link to="/my-orders" className="hover:text-[#B69A65] transition">My Orders</Link>
              <Link to="/profile" className="hover:text-[#B69A65] transition">My Profile</Link>
              <Link to="/cart" className="hover:text-[#B69A65] transition">Shopping Cart</Link>
              <Link to="/wishlist" className="hover:text-[#B69A65] transition">My Wishlist</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">
              Stay Connected
            </h3>

            <p className="text-gray-400 text-sm leading-7 mb-5">
              Get updates about new arrivals and exclusive collections.
            </p>

            <Link
              to="/product"
              className="inline-flex items-center gap-3 bg-[#B69A65] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-white hover:text-[#191919] transition-all duration-300"
            >
              Explore Collection
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} ShopNest. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Designed with care for better shopping.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
