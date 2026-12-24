import React from 'react'
import { useNavigate } from 'react-router-dom'

const ShopByCategory = ({ setSelectedCategory }) => {
    
    const navigate = useNavigate()
    const categories = [
  {
    name: 'Electronics',
    image: '/images/electronics.jpg'
  },
  {
    name: 'Fashion',
    image: '/images/fashion.jpg'
  },
  {
    name: 'Accessories',
    image: '/images/accessories.jpg'
  },
  {
    name: 'Gaming',
    image: '/images/gaming.jpg'
  }
]
  return (
    <section className="bg-[#F7F4EE] px-5 py-12 mb-2">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-[#B69A65] uppercase tracking-[4px] text-xs font-semibold mb-3">
            Explore Collections
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#191919]">
            Shop By Category
          </h2>

          <p className="text-gray-500 mt-3">
            Find exactly what you are looking for.
          </p>
        </div>

      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

  {categories.map((category, index) => (
 <button
  key={index}
onClick={() => {
  setSelectedCategory(category.name)
  navigate('/product', {
    state: { scrollToProducts: true }
  })
}}
  className="group relative h-[220px] md:h-[280px] rounded-2xl overflow-hidden cursor-pointer w-full text-left"
>

      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-fill group-hover:scale-110 transition-transform duration-500"
      />

      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-all duration-300" />

      <h3 className="absolute bottom-6 left-0 right-0 text-center text-white text-xl font-semibold">
        {category.name}
      </h3>

    </button>
  ))}

</div>

    </section>
  )
}

export default ShopByCategory