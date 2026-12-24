
import React from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react'

const About = () => {
  return (
    <div className="bg-[#F7F4EE] text-[#191919]">

      {/* Hero Section */}
      <section className="px-6 py-20 md:py-28 text-center">
        <p className="text-[#B69A65] uppercase tracking-[5px] text-xs font-semibold mb-5">
          About ShopNest
        </p>

        <h1 className="text-4xl md:text-6xl font-serif font-bold max-w-4xl mx-auto leading-tight">
          More Than Shopping.
          <span className="text-[#B69A65]"> A Better Experience.</span>
        </h1>

        <p className="text-gray-500 max-w-2xl mx-auto mt-7 leading-8">
          Welcome to ShopNest, your destination for discovering
          everyday essentials, modern lifestyle products and
          carefully selected collections.
        </p>

        <Link
          to="/product"
          className="inline-flex items-center gap-3 mt-9 bg-[#191919] text-white px-8 py-4 hover:bg-[#B69A65] transition"
        >
          Explore Our Collection
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* Our Story */}
      <section className="bg-white px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-[#B69A65] uppercase tracking-[4px] text-xs font-semibold mb-4">
              Our Story
            </p>

            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-7">
              Welcome to the World of ShopNest
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              ShopNest was created with a simple idea: make
              online shopping easier, more enjoyable and more
              accessible.
            </p>

            <p className="text-gray-600 leading-8">
              From electronics and fashion to accessories and
              gaming products, we bring different categories
              together in one convenient place.
            </p>
          </div>

          <div className="bg-[#F7F4EE] rounded-2xl p-5 md:p-8">
            <div className="aspect-[4/3] rounded-xl bg-[#E5DED1] flex items-center justify-center">
              <ShoppingBag size={110} strokeWidth={1} className="text-[#B69A65]" />
            </div>
            <p className="text-center text-sm tracking-[3px] uppercase text-[#B69A65] mt-5">
              Discover • Explore • Enjoy
            </p>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#B69A65] uppercase tracking-[4px] text-xs font-semibold mb-3">
              What Drives Us
            </p>

            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-7">

            <div className="bg-white p-9 md:p-12 rounded-2xl border border-[#E5DED1]">
              <Sparkles size={35} className="text-[#B69A65] mb-6" />

              <h3 className="text-2xl font-serif font-bold mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To create a convenient online shopping experience
                where customers can explore different products,
                discover new favourites and shop with confidence.
              </p>
            </div>

            <div className="bg-[#191919] text-white p-9 md:p-12 rounded-2xl">
              <Heart size={35} className="text-[#B69A65] mb-6" />

              <h3 className="text-2xl font-serif font-bold mb-4">
                Our Vision
              </h3>

              <p className="text-gray-300 leading-8">
                To grow ShopNest into a trusted online shopping
                destination known for simplicity, thoughtful
                collections and a customer-focused experience.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-6 py-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#B69A65] uppercase tracking-[4px] text-xs font-semibold mb-3">
              The ShopNest Difference
            </p>

            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              Why Choose ShopNest?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="text-center p-8 rounded-2xl bg-[#F7F4EE]">
              <ShoppingBag size={38} className="mx-auto text-[#B69A65] mb-5" />
              <h3 className="text-xl font-semibold mb-3">
                Multiple Categories
              </h3>
              <p className="text-gray-500 leading-7">
                Explore electronics, fashion, accessories and gaming
                products in one place.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-[#F7F4EE]">
              <ShieldCheck size={38} className="mx-auto text-[#B69A65] mb-5" />
              <h3 className="text-xl font-semibold mb-3">
                Customer Confidence
              </h3>
              <p className="text-gray-500 leading-7">
                Enjoy a clear and convenient shopping journey
                from browsing to checkout.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-[#F7F4EE]">
              <Heart size={38} className="mx-auto text-[#B69A65] mb-5" />
              <h3 className="text-xl font-semibold mb-3">
                Customer First
              </h3>
              <p className="text-gray-500 leading-7">
                We aim to make every visit simple, enjoyable
                and easy to navigate.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 text-center">
        <p className="text-[#B69A65] uppercase tracking-[4px] text-xs font-semibold mb-4">
          Your Journey Starts Here
        </p>

        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
          Discover Something You Love.
        </h2>

        <p className="text-gray-500 max-w-xl mx-auto mb-9 leading-7">
          Explore our collections and find products that
          fit your everyday lifestyle.
        </p>

        <Link
          to="/product"
          className="inline-flex items-center gap-3 bg-[#191919] text-white px-9 py-4 hover:bg-[#B69A65] transition"
        >
          Start Shopping
          <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  )
}

export default About
