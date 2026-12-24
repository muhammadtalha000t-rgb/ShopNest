
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Productcard from '../components/Productcard'

const Productdetails = ({
  addToCart,
  addToWishlist,
  wishlist = [],
  products = [],
  selectedCategory = 'All',
setSelectedCategory = () => {}
}) => {
  const location = useLocation()

useEffect(() => {
  if (location.state?.scrollToProducts) {
    document.getElementById('shop-products')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })

    window.history.replaceState({}, document.title)
  }
},[location])
useEffect(() => {
  if (location.state?.searchQuery !== undefined) {
    setSearchTerm(location.state.searchQuery)
  }
}, [location.state])

const [searchTerm, setSearchTerm] = useState('')
const [sortOrder, setSortOrder] = useState('default')
const filteredProducts = products
  .filter((item) => {

    const matchesSearch = (item.title || '')
      .trim()
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      (item.category || 'Other').trim().toLowerCase() ===
      selectedCategory.trim().toLowerCase()

    return matchesSearch && matchesCategory
  })
  .sort((a, b) => {

    if (sortOrder === 'low-high') {
      return Number(a.price) - Number(b.price)
    }

    if (sortOrder === 'high-low') {
      return Number(b.price) - Number(a.price)
    }

    return 0
  })
  return (
    <section className="bg-[#F7F4EE] px-6 py-16 min-h-screen">

      <div id="shop-products" className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-3">
            Our Collection
          </p>

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#191919] mb-4">
            Discover Our Products
          </h1>

          <p className="text-gray-500">
            Explore our carefully selected collection.
          </p>

        </div>



        {/* Category Filters */}
<div className="flex flex-wrap justify-center gap-3 mb-10">

{['All', 'Electronics', 'Fashion', 'Accessories', 'Gaming'].map((category) => (
    <button
      key={category}
      onClick={() => setSelectedCategory(category)}
      className={`px-6 py-2 rounded-full border cursor-pointer transition ${
        selectedCategory === category
          ? 'bg-[#191919] text-white border-[#191919]'
          : 'bg-white text-[#191919] border-[#E5DED1] hover:border-[#B69A65]'
      }`}
    >
      {category}
    </button>

  ))}

</div>

        {/* Product Count */}
        {/* Search and Product Count */}
<div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-8">

  <p className="text-gray-600">
    Showing <span className="font-bold text-[#191919]">
      {filteredProducts.length}
    </span> products
  </p>

  <div className="relative w-full md:w-80">
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full border border-[#E5DED1] rounded-xl px-5 py-3 outline-none focus:border-[#B69A65] bg-white"
    />
  </div>
  <select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
  className="w-full md:w-52 border border-[#E5DED1] rounded-xl px-4 py-3 outline-none focus:border-[#B69A65] bg-white"
>
  <option value="default">Featured</option>
  <option value="low-high">Price: Low to High</option>
  <option value="high-low">Price: High to Low</option>
</select>

</div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

       {filteredProducts.length > 0 ? (

           filteredProducts.map((item) => {

              const isWishlisted = wishlist.some(
                product => product.id === item.id
              )

              return (
                <Productcard
                  key={item.id}
                  id={item.id}
                  img={item.image}
                  title={item.title}
                  price={item.price}
                  category={item.category}
                  onAddToCart={() => addToCart(item)}
                  onAddToWishlist={() => addToWishlist(item)}
                  isWishlisted={isWishlisted}
                />
              )
            })

     ) : (
  <p className="col-span-full text-center text-gray-500 py-16">
    {searchTerm
      ? 'No products found. Try another search.'
      : 'No products available.'}
  </p>
)}

        </div>

      </div>

    </section>
  )
}

export default Productdetails
