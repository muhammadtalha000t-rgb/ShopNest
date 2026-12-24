
import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'

const Checkout = ({ cart ,placeOrder }) => {

    const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  })

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  )

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

const handleSubmit = (e) => {
  e.preventDefault()

  if (cart.length === 0) {
    alert('Your cart is empty!')
    return
  }

  placeOrder(form, cart)
  navigate('/order-success')
}


  return (
   <section className="min-h-screen bg-[#F7F4EE] px-5 py-14 md:px-8 md:py-20">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl md:text-5xl font-serif font-semibold text-[#191919] tracking-tight mb-4">
          Checkout
        </h1>

        <p className="text-gray-500 mb-10">
          Complete your details to place your order.
        </p>

        {cart.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              Your cart is empty
            </h2>
            <Link to="/product" className="text-[#B69A65] underline">
              Continue Shopping
            </Link>
          </div>
        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Customer Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-2 bg-white p-7 md:p-10 rounded-2xl border border-[#E5DED1]/70 shadow-lg"
            >

              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#191919] mb-8">
                Shipping Information
              </h2>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

                {[
                  { label: 'Full Name', name: 'name', type: 'text' },
                  { label: 'Email Address', name: 'email', type: 'email' },
                  { label: 'Phone Number', name: 'phone', type: 'tel' },
                  { label: 'City', name: 'city', type: 'text' },
                  { label: 'Postal Code', name: 'postalCode', type: 'text' }
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      required
                     className="w-full border border-[#E5DED1] rounded-xl px-4 py-3 outline-none bg-[#FDFCF9] focus:border-[#B69A65] focus:ring-2 focus:ring-[#B69A65]/20 transition-all duration-300"                    />
                  </div>
                ))}

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Complete Address
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full border border-[#E5DED1] rounded-xl px-4 py-3 outline-none bg-[#FDFCF9] focus:border-[#B69A65] focus:ring-2 focus:ring-[#B69A65]/20 transition-all duration-300 resize-none"                  />
                </div>

              </div>

              <button
                type="submit"
                className="w-full bg-[#191919] text-white py-4 mt-6 rounded-xl font-semibold tracking-wide shadow-md hover:bg-[#B69A65] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"              >
                Place Order
              </button>

            </form>

            {/* Order Summary */}
               <div className="bg-white p-7 md:p-8 rounded-2xl border border-[#E5DED1]/70 shadow-lg h-fit lg:sticky lg:top-28">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#191919] mb-8">
               Your Order
               </h2>

              <div className="space-y-5">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">

                    <img
                      src={item.image}
                      alt={item.title}
                    className="w-20 h-20 object-contain bg-[#F7F4EE] rounded-xl p-2 border border-[#E5DED1]/60 hover:scale-105 transition-transform duration-300"
                    />

                    <div className="flex-1">
                     <h3 className="font-semibold text-[#191919] text-base md:text-lg leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                <p className="font-semibold text-[#B69A65] whitespace-nowrap">
                   ${(Number(item.price) * item.quantity).toFixed(2)}
                 </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#E5DED1] mt-6 pt-5 space-y-3">

                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span>Free</span>
                </div>

                   <div className="flex justify-between items-center text-xl font-bold pt-5 mt-2 border-t border-[#E5DED1]">                  <span>Total</span>
                  <span className="text-[#B69A65]">
                    ${total.toFixed(2)}
                  </span>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  )
}

export default Checkout
