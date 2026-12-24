  import React from 'react'
  import { Link } from 'react-router-dom'
  import { ArrowRight } from 'lucide-react'

  const Hero = () => {
    return (
    <section className="bg-[#F7F4EE] px-5  mb-3 py-12 md:py-16">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center ">

          {/* Left Content */}
         <div className="flex flex-col justify-center">

            <p className="text-[#B69A65] uppercase tracking-[4px] text-sm font-semibold mb-5">
              The Art of Everyday Luxury
            </p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-[#191919] leading-[1.05] tracking-tight">
              Style That
              <br />
              Speaks <span className="italic text-[#B69A65]">For You.</span>
            </h1>

            <p className="text-gray-600 mt-7 leading-8 text-base md:text-lg max-w-lg">
              Discover a collection of timeless essentials,
              premium accessories and modern lifestyle products.
              Make every moment special with ShopNest.
            </p>

            <div className="flex gap-4 mt-8">

              <Link
                to="/product"
className="bg-[#191919] text-white px-8 py-4 flex items-center gap-3 text-sm font-semibold tracking-wide hover:bg-[#B69A65] hover:-translate-y-1 transition-all duration-300 shadow-lg"
              >
                Shop Collection
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="bg-[#191919] text-white px-8 py-4 flex items-center gap-3 text-sm font-semibold tracking-wide hover:bg-[#B69A65] hover:-translate-y-1 transition-all duration-300 shadow-lg"
              >
                Discover More
              </Link>

            </div>

           <div className="flex flex-wrap gap-10 mt-14 pt-8 border-t border-[#E5DED1]">
              <div>
                <h2 className="text-3xl font-serif font-semibold text-[#191919]">500+</h2>
                <p className="text-gray-500 text-xs uppercase tracking-[2px] mt-2 font-medium">Products</p>
              </div>

              <div>
                <h2 className="text-3xl font-serif font-semibold text-[#191919]">10k+</h2>
                <p className="text-gray-500 text-xs uppercase tracking-[2px] mt-2 font-medium">Customers</p>
              </div>

              <div>
                <h2 className="text-3xl font-serif font-semibold text-[#191919]">100%</h2>
                <p className="text-gray-500 text-xs uppercase tracking-[2px] mt-2 font-medium">Quality</p>
              </div>
            </div>

          </div>

          {/* Right Image */}
       <div className="relative h-[400px] md:h-[600px] overflow-hidden rounded-2xl shadow-2xl group">
  <img
    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
    alt="ShopNest luxury fashion collection"
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
  />
  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-500"></div>
  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-lg">
  <p className="text-xs uppercase tracking-[3px] text-[#B69A65] font-semibold">
    ShopNest Exclusive
  </p>
  <p className="text-[#191919] font-serif text-lg mt-1">
    Everyday Elegance
  </p>
</div>
</div>
        </div>
      </section>
    )
  }

  export default Hero