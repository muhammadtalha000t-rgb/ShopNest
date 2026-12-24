
import React from 'react'

const Wishlist = ({ wishlist, removeFromWishlist, addToCart }) => {

  return (
    <section className="min-h-screen bg-[#F7F4EE] px-6 py-16">

      <div className="max-w-7xl mx-auto">

        <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-3">
          Your Favorites
        </p>

        <h1 className="text-4xl font-serif text-[#191919] mb-10">
          My Wishlist ❤️
        </h1>

        {wishlist.length === 0 ? (
          <p className="text-gray-500 text-lg">
            Your wishlist is empty.
          </p>
        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {wishlist.map(product => (

              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E5DED1]"
              >

                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">

                  <h2 className="text-xl font-serif mb-2">
                    {product.title}
                  </h2>

                  <p className="text-[#B69A65] font-semibold mb-5">
                    ${product.price}
                  </p>

                  <div className="flex gap-3">

                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-[#191919] text-white py-3 rounded-lg"
                    >
                      Add to Cart
                    </button>

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="border border-red-300 text-red-500 px-4 rounded-lg"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  )
}

export default Wishlist
