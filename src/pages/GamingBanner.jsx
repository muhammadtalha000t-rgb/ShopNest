
import React from 'react'
import { Link } from 'react-router-dom'

const GamingBanner = () => {
  return (
    <section className="bg-[#191919] px-5 py-12 md:py-8">

<div className="max-w-7xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
        <Link to="/product" className="block">

          <img
            src="/images/shopnest-pubg-banner.png"
            alt="ShopNest PUBG Gaming Earbuds"
className="block w-full h-[140px] md:h-[190px] object-fill"         />

        </Link>

      </div>

    </section>
  )
}

export default GamingBanner
