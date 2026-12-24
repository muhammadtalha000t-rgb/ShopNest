
import React, { useState } from 'react'
import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Package,
  ExternalLink,
  Crown
} from 'lucide-react'



const Admin = ({

  
  orders,
  updateOrderStatus,
  deleteOrder,
  products,
  addProduct,
  updateProduct,
  deleteProduct
}) => {



  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total),
    0
  )

  const pendingOrders = orders.filter(
    order => (order.status || 'Pending') === 'Pending'
  ).length

  const shippedOrders = orders.filter(
    order => order.status === 'Shipped'
  ).length

  const deliveredOrders = orders.filter(
    order => order.status === 'Delivered'
  ).length

// Product Form State
const emptyForm = {
  title: '',
  price: '',
  category: 'Electronics',
  description: '',
  image1: '',
  image2: '',
  image3: '',
  image4: ''
}

const [form, setForm] = useState(emptyForm)
const [editingId, setEditingId] = useState(null)
const [searchOrder, setSearchOrder] = useState('')
const [orderStatusFilter, setOrderStatusFilter] = useState('All')

// Reset Form
const resetForm = () => {
  setForm(emptyForm)
  setEditingId(null)
}

// Add / Update Product
const handleSubmit = (e) => {
  e.preventDefault()

  const imageUrls = [
    form.image1,
    form.image2,
    form.image3,
    form.image4
  ].map(url => url.trim()).filter(Boolean)

  if (!form.title.trim() || !form.price || imageUrls.length === 0) {
    alert('Please enter product name, price and at least one image URL')
    return
  }

  if (Number(form.price) <= 0) {
    alert('Price must be greater than zero')
    return
  }

const productData = {
  title: form.title,
  price: form.price,
  category: form.category,
  description: form.description,
  image: imageUrls[0],
  images: imageUrls
}

  if (editingId !== null) {
    updateProduct(editingId, productData)
    alert('Product updated successfully!')
  } else {
    addProduct(productData)
    alert('Product added successfully!')
  }

  resetForm()
}

// Edit Product
const handleEdit = (product) => {
  const images = product.images?.length
    ? product.images
    : [product.image]

setForm({
  title: product.title,
  price: product.price,
  category: product.category || 'Electronics',
  description: product.description || '',
  image1: product.images?.[0] || product.image || '',
  image2: product.images?.[1] || '',
  image3: product.images?.[2] || '',
  image4: product.images?.[3] || ''
})

  setEditingId(product.id)

document.getElementById('products')?.scrollIntoView({
  behavior: 'smooth',
  block: 'start'
})
}

const filteredOrders = orders.filter(order => {
  const search = searchOrder.toLowerCase()

  const matchesSearch =
    String(order.id).toLowerCase().includes(search) ||
    (order.customer?.name || '').toLowerCase().includes(search) ||
    (order.customer?.email || '').toLowerCase().includes(search)

  const currentStatus = order.status || 'Pending'

  const matchesStatus =
    orderStatusFilter === 'All' ||
    currentStatus === orderStatusFilter

  return matchesSearch && matchesStatus
})


  return (
    <div className="min-h-screen bg-[#F7F4EE] flex flex-col md:flex-row">

      {/* Sidebar */}
      {/* Sidebar */}
<aside className="w-full md:w-64 bg-[#191919] text-white p-6 md:min-h-screen flex flex-col">

  {/* Logo */}
  <div className="mb-12">
    <h1 className="text-3xl font-serif font-bold text-[#B69A65]">
      ShopNest
    </h1>
    <p className="text-gray-400 text-xs mt-1 tracking-widest">
      ADMIN PANEL
    </p>
  </div>

  {/* Navigation */}
  <p className="text-gray-500 uppercase text-xs tracking-widest mb-5">
    Main Menu
  </p>

  <nav className="space-y-3">

    <a href="#overview" className="flex items-center gap-4 bg-[#B69A65] text-white p-3 rounded-xl">
      <LayoutDashboard size={20} />
      Dashboard
    </a>

    <a href="#analytics" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition">
      <BarChart3 size={20} />
      Analytics
    </a>

    <a href="#orders" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition">
      <ShoppingCart size={20} />
      Orders
    </a>

    <a href="#products" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition">
      <Package size={20} />
      Products
    </a>

    <a href="/" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition">
      <ExternalLink size={20} />
      Visit Store
    </a>

  </nav>

  {/* Admin Info */}
  <div className="mt-auto pt-10 border-t border-white/10">

    <div className="flex items-center gap-3">
      <Crown className="text-[#B69A65]" size={25} />

      <div>
        <p className="font-semibold text-sm">ShopNest Admin</p>
        <p className="text-xs text-gray-400">Store Management</p>
      </div>
    </div>

  </div>

</aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-10">

        {/* Header */}
        <div id="overview" className="mb-10">
          <p className="text-[#B69A65] uppercase tracking-widest text-sm">
            Store Management
          </p>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#191919] mt-2">
           Welcome Back, Admin!
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome to your ShopNest admin panel.
          </p>
        </div>

        {/* Dashboard Cards */}
    
{/* Dashboard Statistics Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

  {/* Total Orders */}
  <div className="bg-white p-6 rounded-2xl border border-[#E5DED1] shadow-sm hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <p className="text-gray-500 font-medium">Total Orders</p>
      <div className="bg-blue-50 p-3 rounded-xl">
        <ShoppingCart className="text-blue-600" size={23} />
      </div>
    </div>
    <h2 className="text-3xl font-bold text-[#191919] mt-5">
      {orders.length}
    </h2>
    <p className="text-sm text-gray-400 mt-2">All customer orders</p>
  </div>

  {/* Total Revenue */}
  <div className="bg-white p-6 rounded-2xl border border-[#E5DED1] shadow-sm hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <p className="text-gray-500 font-medium">Total Revenue</p>
      <div className="bg-amber-50 p-3 rounded-xl">
        <BarChart3 className="text-[#B69A65]" size={23} />
      </div>
    </div>
    <h2 className="text-3xl font-bold text-[#B69A65] mt-5">
      ${totalRevenue.toFixed(2)}
    </h2>
    <p className="text-sm text-gray-400 mt-2">Revenue from placed orders</p>
  </div>

  {/* Pending Orders */}
  <div className="bg-white p-6 rounded-2xl border border-[#E5DED1] shadow-sm hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <p className="text-gray-500 font-medium">Pending Orders</p>
      <div className="bg-orange-50 p-3 rounded-xl">
        <Package className="text-orange-500" size={23} />
      </div>
    </div>
    <h2 className="text-3xl font-bold text-[#191919] mt-5">
      {pendingOrders}
    </h2>
    <p className="text-sm text-gray-400 mt-2">Awaiting processing</p>
  </div>

  {/* Delivered Orders */}
  <div className="bg-white p-6 rounded-2xl border border-[#E5DED1] shadow-sm hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <p className="text-gray-500 font-medium">Delivered Orders</p>
      <div className="bg-green-50 p-3 rounded-xl">
        <Crown className="text-green-600" size={23} />
      </div>
    </div>
    <h2 className="text-3xl font-bold text-[#191919] mt-5">
      {deliveredOrders}
    </h2>
    <p className="text-sm text-gray-400 mt-2">Successfully delivered</p>
  </div>

</div>


        {/* Analytics */}
        
{/* Analytics */}
<div
  id="analytics"
  className="bg-white rounded-2xl border border-[#E5DED1] p-6 mb-10 shadow-sm"
>
  <div className="mb-8">
    <p className="text-[#B69A65] uppercase tracking-widest text-xs font-semibold">
      Performance Overview
    </p>
    <h2 className="text-2xl font-serif font-bold text-[#191919] mt-2">
      Order Analytics
    </h2>
    <p className="text-gray-500 text-sm mt-1">
      Track the progress of your customer orders.
    </p>
  </div>

  {(() => {
    const total = orders.length

    const getPercentage = (count) =>
      total === 0 ? 0 : Math.round((count / total) * 100)

    const analytics = [
      {
        title: 'Pending Orders',
        count: pendingOrders,
        color: 'bg-orange-400',
        text: 'text-orange-600',
        bg: 'bg-orange-50'
      },
      {
        title: 'Shipped Orders',
        count: shippedOrders,
        color: 'bg-blue-500',
        text: 'text-blue-600',
        bg: 'bg-blue-50'
      },
      {
        title: 'Delivered Orders',
        count: deliveredOrders,
        color: 'bg-green-500',
        text: 'text-green-600',
        bg: 'bg-green-50'
      }
    ]

    return (
      <div className="space-y-7">
        {analytics.map((item) => (
          <div key={item.title}>
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="font-semibold text-[#191919]">
                  {item.title}
                </p>
                <p className="text-sm text-gray-400">
                  {item.count} orders
                </p>
              </div>

              <span className={`${item.text} ${item.bg} px-3 py-1 rounded-full text-sm font-bold`}>
                {getPercentage(item.count)}%
              </span>
            </div>

            <div className="w-full h-3 bg-[#F1EEE8] rounded-full overflow-hidden">
              <div
                className={`${item.color} h-full rounded-full transition-all duration-500`}
                style={{ width: `${getPercentage(item.count)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    )
  })()}

  <div className="mt-8 pt-5 border-t border-[#E5DED1] flex justify-between items-center">
    <p className="text-gray-500 text-sm">Total Orders</p>
    <p className="text-xl font-bold text-[#191919]">{orders.length}</p>
  </div>
</div>




{/* Product Management */}
<div id="products" className="bg-white rounded-xl border border-[#E5DED1] p-6 mb-10">

  <h2 className="text-2xl font-serif font-bold mb-6">
    Product Management
  </h2>

  {/* Add / Edit Form */}
  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">

   


{/* Product Name */}
<input
  type="text"
  placeholder="Product Name"
  value={form.title}
  onChange={(e) => setForm({ ...form, title: e.target.value })}
  className="border border-[#E5DED1] rounded-lg p-3 outline-none"
/>

{/* Product Price */}
<input
  type="number"
  placeholder="Product Price"
  value={form.price}
  onChange={(e) => setForm({ ...form, price: e.target.value })}
  className="border border-[#E5DED1] rounded-lg p-3 outline-none"
/>
{/* Product Category */}
<div>
  <label className="block text-sm font-semibold text-[#191919] mb-2">
    Product Category
  </label>

  <select
    value={form.category}
    onChange={(e) =>
      setForm({ ...form, category: e.target.value })
    }
    className="w-full border border-[#E5DED1] rounded-xl px-4 py-3 outline-none focus:border-[#B69A65] bg-white"
  >
    <option value="Electronics">Electronics</option>
    <option value="Accessories">Accessories</option>
    <option value="Fashion">Fashion</option>
    <option value="Home">Home</option>
  </select>
</div>

{/* Product Description */}
<div>
  <label className="block text-sm font-semibold text-[#191919] mb-2">
    Product Description
  </label>

  <textarea
    value={form.description}
    onChange={(e) =>
      setForm({ ...form, description: e.target.value })
    }
    placeholder="Write product description..."
    rows="4"
    className="w-full border border-[#E5DED1] rounded-xl px-4 py-3 outline-none focus:border-[#B69A65] bg-white resize-none"
  />
</div>

{/* Product Image URLs */}

<input
  type="text"
  placeholder="Main Product Image URL (Required)"
  value={form.image1}
  onChange={(e) => setForm({ ...form, image1: e.target.value })}
  className="border border-[#E5DED1] rounded-lg p-3 outline-none md:col-span-2"
/>

<input
  type="text"
  placeholder="Second Image URL (Optional)"
  value={form.image2}
  onChange={(e) => setForm({ ...form, image2: e.target.value })}
  className="border border-[#E5DED1] rounded-lg p-3 outline-none"
/>

<input
  type="text"
  placeholder="Third Image URL (Optional)"
  value={form.image3}
  onChange={(e) => setForm({ ...form, image3: e.target.value })}
  className="border border-[#E5DED1] rounded-lg p-3 outline-none"
/>

<input
  type="text"
  placeholder="Fourth Image URL (Optional)"
  value={form.image4}
  onChange={(e) => setForm({ ...form, image4: e.target.value })}
  className="border border-[#E5DED1] rounded-lg p-3 outline-none md:col-span-2"
/>


{/* Image Preview */}

<div className="md:col-span-2 flex flex-wrap gap-3">

  {[form.image1, form.image2, form.image3, form.image4]
    .filter(url => url.trim())
    .map((url, index) => (
      <img
        key={index}
        src={url}
        alt={`Product preview ${index + 1}`}
        className="w-20 h-20 object-contain border rounded-lg p-1"
      />
    ))}

</div>


    <button
      type="submit"
      className="bg-[#191919] text-white p-3 rounded-lg hover:bg-[#B69A65]"
    >
      {editingId ? 'Update Product' : 'Add Product'}
    </button>

    {editingId && (
      <button
        type="button"
       onClick={resetForm}
        className="border border-[#E5DED1] p-3 rounded-lg"
      >
        Cancel Edit
      </button>
    )}

  </form>

  {/* Product List */}
  <h3 className="text-xl font-serif font-bold mb-5">
    All Products ({products.length})
  </h3>

  <div className="space-y-4">

    {products.map(product => (

      <div
        key={product.id}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#E5DED1] rounded-xl p-4"
      >

        <div className="flex items-center gap-4">

          <img
            src={product.image}
            alt={product.title}
            className="w-16 h-16 object-cover rounded-lg"
          />

          <div>
            <h4 className="font-semibold">
              {product.title}
            </h4>

            <p className="text-[#B69A65] font-bold">
              ${Number(product.price).toFixed(2)}
            </p>
          </div>

        </div>

        <div className="flex gap-3">

          <button
            onClick={() => handleEdit(product)}
            className="bg-[#F7F4EE] px-4 py-2 rounded-lg hover:bg-[#E5DED1]"
          >
            Edit
          </button>

          <button
            onClick={() => {
              if (window.confirm('Delete this product?')) {
                deleteProduct(product.id)
              }
            }}
            className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100"
          >
            Delete
          </button>

        </div>

      </div>

    ))}

  </div>

</div>



        {/* Orders Table */}
        <div id="orders" className="bg-white rounded-xl border border-[#E5DED1] overflow-hidden">

   
<div className="p-6 border-b border-[#E5DED1] flex flex-col md:flex-row md:items-center justify-between gap-4">

  <div>
    <h2 className="text-2xl font-serif font-bold">
      Customer Orders
    </h2>

    <p className="text-sm text-gray-500 mt-1">
      Manage and track your customer orders.
    </p>
  </div>


<div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">

  {/* Search */}
  <input
    type="text"
    placeholder="Search by ID, name or email..."
    value={searchOrder}
    onChange={(e) => setSearchOrder(e.target.value)}
    className="border border-[#E5DED1] rounded-lg px-4 py-3 outline-none focus:border-[#B69A65] w-full md:w-72"
  />

  {/* Status Filter */}
  <select
    value={orderStatusFilter}
    onChange={(e) => setOrderStatusFilter(e.target.value)}
    className="border border-[#E5DED1] rounded-lg px-4 py-3 outline-none focus:border-[#B69A65] bg-white"
  >
    <option value="All">All Orders</option>
    <option value="Pending">Pending</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
  </select>

</div>


</div>


          {orders.length === 0 ? (

            <p className="text-center text-gray-500 py-12">
              No orders available yet.
            </p>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[850px]">

                <thead className="bg-[#F7F4EE] text-gray-600 text-sm">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.length === 0 && (
  <tr>
    <td colSpan="6" className="text-center py-8 text-gray-500">
      No matching orders found.
    </td>
  </tr>
)}

                  
                 {filteredOrders.map(order => (

                    <tr key={order.id} className="border-t border-[#E5DED1] hover:bg-[#FAF9F6]">

                      <td className="p-4 font-medium">
                        #{order.id}
                      </td>

                      <td className="p-4">
                        <p className="font-semibold">
                          {order.customer?.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {order.customer?.email}
                        </p>
                      </td>

                      <td className="p-4 font-semibold">
                        ${Number(order.total).toFixed(2)}
                      </td>

                      <td className="p-4 text-gray-500">
                        {order.date}
                      </td>

              
<td className="p-4">
  <select
    value={order.status || 'Pending'}
    onChange={(e) =>
      updateOrderStatus(order.id, e.target.value)
    }
   className={`border rounded-lg p-2 outline-none font-semibold text-sm ${
  (order.status || 'Pending') === 'Pending'
    ? 'bg-orange-50 text-orange-600 border-orange-200'
    : order.status === 'Shipped'
    ? 'bg-blue-50 text-blue-600 border-blue-200'
    : 'bg-green-50 text-green-600 border-green-200'
}`}
  >
    <option value="Pending">Pending</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
  </select>
</td>


                      

                      <td className="p-4">
                        <button
                          onClick={() => {
                            if (window.confirm('Delete this order?')) {
                              deleteOrder(order.id)
                            }
                          }}
                          className="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Delete
                        </button>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

    </div>
  )
}

export default Admin
