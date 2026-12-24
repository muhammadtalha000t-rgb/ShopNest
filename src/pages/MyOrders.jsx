
import React from 'react'
import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'

const MyOrders = ({ orders }) => {
  return (
<section className="min-h-screen bg-[#F7F4EE] px-5 py-14 md:px-8 md:py-20">
      <div className="max-w-5xl mx-auto">

<h1 className="text-4xl md:text-5xl font-serif font-semibold text-[#191919] tracking-tight mb-4">          My Orders
        </h1>

<p className="text-gray-500 text-base md:text-lg leading-8 mb-12">          Track and view your previous purchases.
        </p>

        {orders.length === 0 ? (

<div className="bg-white rounded-3xl border border-[#E5DED1]/70 p-12 md:p-16 text-center shadow-lg max-w-3xl mx-auto">
         <div className="w-24 h-24 mx-auto mb-7 rounded-full bg-[#F7F4EE] flex items-center justify-center">
  <Package size={42} className="text-[#B69A65]" strokeWidth={1.5} />
</div>

<h2 className="text-3xl font-serif font-semibold text-[#191919] mb-4">              No Orders Yet
            </h2>

            <p className="text-gray-500 mb-6">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/product"
className="inline-flex items-center justify-center bg-[#191919] text-white px-8 py-4 rounded-xl font-semibold tracking-wide shadow-md hover:bg-[#B69A65] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order.id}
className="bg-white border border-[#E5DED1]/70 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"              >

<div className="flex flex-wrap justify-between items-center gap-6 border-b border-[#E5DED1] pb-6 mb-7">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
<p className="font-semibold text-[#191919] text-lg tracking-wide">
  #{order.id}
</p>                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Order Date</p>
<p className="font-medium text-[#191919] text-base">
  {order.date}
</p>                  </div>

     <div>
  <p className="text-sm text-gray-500 mb-2">Status</p>

  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
    order.status === 'Delivered'
      ? 'bg-green-100 text-green-700'
      : order.status === 'Shipped'
      ? 'bg-blue-100 text-blue-700'
      : 'bg-yellow-100 text-yellow-700'
  }`}>
    {order.status || 'Pending'}
  </span>
</div>

                </div>

                <div className="space-y-4">

                  {order.items.map((item) => (

                    <div key={item.id} className="flex items-center gap-4">

                      <img
                        src={item.image}
                        alt={item.title}
className="w-20 h-20 object-contain bg-[#F7F4EE] rounded-xl p-2 border border-[#E5DED1]/60"                      />

                      <div className="flex-1">
<h3 className="font-semibold text-[#191919] text-base md:text-lg leading-snug">
  {item.title}
</h3>                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                   <p className="font-semibold text-[#B69A65] text-base md:text-lg whitespace-nowrap">
  ${(Number(item.price) * item.quantity).toFixed(2)}
</p>

                    </div>

                  ))}

                </div>


{/* Order Tracking */}
<div className="mt-8 mb-6">

  <h3 className="font-serif text-xl font-bold mb-6">
    Order Tracking
  </h3>

  <div className="flex items-center justify-between">

    {['Pending', 'Shipped', 'Delivered'].map((status, index) => {

      const steps = ['Pending', 'Shipped', 'Delivered']
      const currentStep = steps.indexOf(order.status || 'Pending')
      const completed = index <= currentStep

      return (
        <React.Fragment key={status}>

          <div className="flex flex-col items-center">

<div className={`w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md transition-all duration-300 ${              completed ? 'bg-[#B69A65]' : 'bg-gray-300'
            }`}>
              {completed ? '✓' : index + 1}
            </div>

<p className={`text-xs md:text-sm mt-3 font-semibold tracking-wide ${              completed ? 'text-[#191919]' : 'text-gray-400'
            }`}>
              {status}
            </p>

          </div>

          {index !== 2 && (
<div className={`flex-1 h-1.5 mx-2 rounded-full transition-all duration-500 ${              index < currentStep ? 'bg-[#B69A65]' : 'bg-gray-300'
            }`} />
          )}

        </React.Fragment>
      )
    })}

  </div>

</div>


<div className="border-t border-[#E5DED1] mt-7 pt-6 flex justify-between items-center">
<span className="text-lg font-semibold text-[#191919]">
  Order Total
</span>
                 <span className="text-2xl font-bold text-[#B69A65] tracking-tight">
  ${Number(order.total).toFixed(2)}
</span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  )
}

export default MyOrders
