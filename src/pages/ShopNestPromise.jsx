
import React from 'react'
import {
  ShieldCheck,
  Truck,
  RefreshCcw,
  Headset
} from 'lucide-react'

const ShopNestPromise = () => {

  const promises = [
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Get your orders delivered safely and quickly.'
    },
    {
      icon: ShieldCheck,
      title: 'Secure Shopping',
      description: 'Your payments and personal details stay protected.'
    },
    {
      icon: RefreshCcw,
      title: 'Easy Returns',
      description: 'Shop confidently with a simple return process.'
    },
    {
      icon: Headset,
      title: 'Customer Support',
      description: 'We are here to help whenever you need us.'
    }
  ]

  return (
    <section className="bg-white py-16 md:py-20 px-5">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-[#B69A65] uppercase tracking-[4px] text-xs font-semibold mb-3">
            The ShopNest Promise
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#191919]">
            Shopping Made Better
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-7">
            More than just shopping. We promise quality,
            convenience and a better experience every time.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {promises.map((item, index) => {

            const Icon = item.icon

            return (
              <div
                key={index}
                className="text-center p-7 rounded-2xl bg-[#F7F4EE] border border-[#E5DED1]/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white flex items-center justify-center">
                  <Icon size={29} className="text-[#B69A65]" strokeWidth={1.7} />
                </div>

                <h3 className="text-lg font-semibold text-[#191919] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 leading-6">
                  {item.description}
                </p>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default ShopNestPromise
