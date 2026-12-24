
import React from 'react'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Cart = ({ cart, removeFromCart, updateQuantity }) => {

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  )

  return (
    <section className="min-h-screen bg-[#F7F4EE] px-5 py-14 md:py-20">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-3">
            Your Collection
          </p>

        <h1 className="text-4xl md:text-5xl font-serif font-semibold text-[#191919] tracking-tight">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            Review your selected products before checkout.
          </p>
        </div>

        {cart.length === 0 ? (

          /* Empty Cart */
         <div className="bg-white rounded-3xl p-12 md:p-16 text-center shadow-lg border border-[#E5DED1]/60 max-w-3xl mx-auto">
            <div className="w-24 h-24 mx-auto mb-7 rounded-full bg-[#F7F4EE] flex items-center justify-center">
              <ShoppingBag size={42} className="text-[#B69A65]" strokeWidth={1.5} />
           </div>

             <h2 className="text-3xl font-serif font-semibold text-[#191919]">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-3 mb-7">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/product"
              className="inline-flex items-center gap-3 bg-[#191919] text-white px-8 py-4 rounded-xl font-semibold shadow-md hover:bg-[#B69A65] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              Continue Shopping <ArrowRight size={18} />
            </Link>
          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Product List */}
            <div className="lg:col-span-2 flex flex-col gap-5">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-7 shadow-sm border border-[#E5DED1]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  {/* Product Image */}
                  <div className="bg-[#F7F4EE] w-36 h-36 rounded-2xl flex items-center justify-center overflow-hidden group">
                    <img
                      src={item.image}
                      alt={item.title}
                     className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 text-center sm:text-left">

                    <h2 className="text-xl md:text-2xl font-serif font-semibold text-[#191919] hover:text-[#B69A65] transition-colors duration-300">
                      {item.title}
                    </h2>

                   <p className="text-lg font-semibold text-[#B69A65] mt-3">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">

                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                       className="border border-[#E5DED1] p-2.5 rounded-lg hover:bg-[#191919] hover:text-white transition-all duration-300"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                       className="border border-[#E5DED1] p-2.5 rounded-lg hover:bg-[#191919] hover:text-white transition-all duration-300"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                  </div>

                  {/* Subtotal and Remove */}
                  <div className="text-center sm:text-right">

                    <p className="font-bold text-lg text-[#191919]">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                     className="flex items-center gap-2 text-red-500 mt-4 text-sm font-medium hover:text-red-700 hover:gap-3 transition-all duration-300"
                    >
                      <Trash2 size={16} /> Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* Order Summary */}
           <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E5DED1]/60 h-fit lg:sticky lg:top-28">

              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#191919] mb-8">
                Order Summary
              </h2>

              <div className="flex justify-between text-gray-600 mb-4">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600 mb-5">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="border-t border-[#E5DED1] pt-5 flex justify-between">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-xl text-[#B69A65]">
                  ${total.toFixed(2)}
                </span>
              </div>

          <Link
  to="/checkout"
 className="block w-full text-center bg-[#191919] text-white py-4 rounded-xl font-semibold tracking-wide shadow-md hover:bg-[#B69A65] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
>
  Proceed to Checkout
</Link>

              <Link
                to="/product"
               className="block text-center text-[#B69A65] mt-6 font-medium hover:text-[#191919] hover:underline transition-all duration-300"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        )}

      </div>

    </section>
  )
}

export default Cart
