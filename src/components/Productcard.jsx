
import React from 'react'
import { Heart, Star, ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Productcard = (props) => {
  const navigate = useNavigate()

  return (
    <div className="group bg-white border border-[#E9E2D7] rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">

      {/* Product Image */}
      <div className="relative bg-[#F7F4EE] h-64 overflow-hidden">

     <img
  src={props.img}
  alt={props.title}
  onClick={() => navigate(`/product/${props.id}`)}
  className="w-full h-full object-contain p-6 cursor-pointer group-hover:scale-110 transition duration-500"
/>

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-[#B69A65] text-white text-[10px] tracking-widest uppercase font-bold px-3 py-2 rounded-full">
          Special
        </span>

        {/* Wishlist */}
        <button
          onClick={props.onAddToWishlist}
          className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-md hover:bg-red-50 hover:scale-110 transition"
          title="Add to Wishlist"
        >
          <Heart
            size={18}
            fill={props.isWishlisted ? "currentColor" : "none"}
            className={props.isWishlisted ? "text-red-500" : "text-gray-600"}
          />
        </button>

      </div>

      {/* Product Details */}
      <div className="p-5">

      <p className="text-xs uppercase tracking-widest text-[#B69A65] mb-2">
  {props.category || 'General'}
</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-[#B69A65] mb-3">

          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={14} fill="currentColor" />
          ))}

          <span className="text-gray-400 text-xs ml-1">
            (5.0)
          </span>

        </div>

        {/* Title */}
     <h2
  onClick={() => navigate(`/product/${props.id}`)}
  className="text-lg font-serif font-bold text-[#191919] cursor-pointer hover:text-[#B69A65] transition"
>
  {props.title}
</h2>

        {/* Price & Cart */}
        <div className="flex items-center justify-between mt-5">

          <p className="text-xl font-bold text-[#B69A65]">
            ${Number(props.price).toFixed(2)}
          </p>

          <button
            onClick={props.onAddToCart}
            className="flex items-center gap-2 bg-[#191919] text-white px-4 py-3 rounded-lg hover:bg-[#B69A65] transition duration-300"
          >
            <ShoppingBag size={17} />
            <span className="text-sm font-medium">
              Add
            </span>
          </button>

        </div>

      </div>

    </div>
  )
}

export default Productcard
