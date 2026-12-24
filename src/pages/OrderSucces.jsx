
import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, ShoppingBag } from 'lucide-react'

const OrderSuccess = () => {
  return (
<section className="min-h-screen bg-[#F7F4EE] flex items-center justify-center px-5 py-16 md:py-24">
       <div className="bg-white max-w-xl w-full text-center p-8 md:p-14 rounded-3xl border border-[#E5DED1]/70 shadow-xl hover:shadow-2xl transition-shadow duration-500 animate-[fadeIn_0.7s_ease-out]">
        <div className="flex justify-center mb-6">
         <div className="bg-green-50 p-6 rounded-full shadow-md">
  <CheckCircle
    size={65}
    strokeWidth={1.5}
    className="text-green-600"
  />
</div>
        </div>

<p className="text-[#B69A65] uppercase tracking-[5px] text-xs md:text-sm font-semibold mb-4">          ShopNest
        </p>

<h1 className="text-3xl md:text-5xl font-serif font-semibold text-[#191919] tracking-tight mb-5">          Order Confirmed!
        </h1>

<p className="text-gray-500 text-base md:text-lg leading-8 mb-9 max-w-md mx-auto">          Thank you for shopping with us. Your order has been successfully submitted.
          We appreciate your trust in ShopNest!
        </p>

<div className="bg-[#F7F4EE] p-6 rounded-2xl mb-9 border border-[#E5DED1]/70 shadow-sm">          <p className="text-sm text-gray-500 mb-2">
            Order Status
          </p>
        <p className="text-xl font-semibold text-green-700 tracking-wide">
  Successfully Placed
</p>
        </div>

     <div className="flex flex-col sm:flex-row justify-center gap-4">

  <Link
    to="/my-orders"
    className="inline-flex items-center justify-center bg-white text-[#191919] border border-[#E5DED1] px-8 py-4 rounded-xl font-semibold hover:bg-[#F7F4EE] hover:-translate-y-1 transition-all duration-300"
  >
    View My Orders
  </Link>

  <Link
    to="/product"
    className="inline-flex items-center justify-center gap-3 bg-[#191919] text-white px-9 py-4 rounded-xl font-semibold tracking-wide shadow-md hover:bg-[#B69A65] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
  >
    <ShoppingBag size={19} />
    Continue Shopping
  </Link>

</div>

        <p className="text-xs text-gray-400 mt-8">
          Thank you for choosing ShopNest.
        </p>

      </div>
    </section>
  )
}

export default OrderSuccess
