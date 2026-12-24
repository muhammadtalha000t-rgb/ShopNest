
import React, { useState } from 'react'
import Productdetails from './Productdetails'
import Hero from '../components/Hero'
import ShopNestPromise from './ShopNestPromise'
import GamingBanner from './GamingBanner'
import ShopByCategory from './ShopByCategory'

const Home = ({
  addToCart,
  addToWishlist,
  wishlist = [],
  products = [],
  selectedCategory,
  setSelectedCategory
}) => {
  return (
    <div>
      <Hero />
    <ShopByCategory
  setSelectedCategory={setSelectedCategory}
/>

    <Productdetails
  addToCart={addToCart}
  addToWishlist={addToWishlist}
  wishlist={wishlist}
  products={products}
  selectedCategory={selectedCategory}
  setSelectedCategory={setSelectedCategory}
/>
      <ShopNestPromise />
      <GamingBanner />
    </div>
  )
}

export default Home
