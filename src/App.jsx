
import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

// Components
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Contactus from './pages/Contactus'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Productdetails from './pages/Productdetails'
import Productview from './pages/Productview'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSucces'
import MyOrders from './pages/MyOrders'
import Admin from './pages/Admin'
import Profile from './pages/Profile'
import Wishlist from './pages/Wishlist'
import Footer from './components/Footer'


// =====================================
// INITIAL PRODUCTS
// =====================================

const initialProducts = [
  {
    id: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR69OiA6yIp79ApBnlrat4e_VgstC_vWEs4RBUDJxMB0w&s=10',
    title: 'Watch',
    price: '109',
    category: 'Accessories'
  },
  {
    id: 2,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUFiW_g4RCr2uRikRTON0lPmEBPkjADXoLK-TiQyQYbxzL3-mO-zqHqadI&s=10',
    title: 'Earbuds',
    price: '110',
    category: 'Electronics'
  },
  {
    id: 3,
    image: 'https://contents.mediadecathlon.com/p3127160/k$17d87b179c81cc5c0109d8c6903e731b/hunting-flashlight-100-lumens-zoom.jpg',
    title: 'Torch',
    price: '120',
    category: 'Electronics'
  },
  {
    id: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmmjk_AP6UdmIoI3sdPgvOE66zD-al4A42qBRqSv1BRA&s=10',
    title: 'Mobile Case',
    price: '140',
    category: 'Accessories'
  }
]


// =====================================
// MAIN APP
// =====================================


const getUserKey = (user) => {
  return user?.id || user?.email || 'guest'
}
const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const location = useLocation()


  // =====================================
  // 1. ALL STATES
  // =====================================

  // Cart State
 const [cart, setCart] = useState(() => {
  const user = JSON.parse(
    localStorage.getItem('shopnest-current-user')
  )

  const userKey = getUserKey(user)

  return JSON.parse(
    localStorage.getItem(`shopnest-cart-${userKey}`)
  ) || []
})

  // Current User State
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(
      localStorage.getItem('shopnest-current-user')
    ) || null
  })

  // Products State
const [products, setProducts] = useState(() => {

  const savedProducts = JSON.parse(
    localStorage.getItem('shopnest-products')
  )
 
  if (!savedProducts) return initialProducts

  return savedProducts.map(product => ({
    ...product,
    category: product.category || (
      ['Watch', 'Mobile Case'].includes(product.title)
        ? 'Accessories'
        : ['Earbuds', 'Torch'].includes(product.title)
        ? 'Electronics'
        : 'Other'
    )
  }))
})

  // Orders State
  const [orders, setOrders] = useState(() => {
    return JSON.parse(
      localStorage.getItem('shopnest-orders')
    ) || []
  })

  // Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    const user = JSON.parse(
      localStorage.getItem('shopnest-current-user')
    )

    const userKey = user?.id || user?.email || 'guest'

    return JSON.parse(
      localStorage.getItem(`shopnest-wishlist-${userKey}`)
    ) || []
  })


  // =====================================
  // 2. ALL USEEFFECT HOOKS
  // =====================================

  // Save Products
  useEffect(() => {
    localStorage.setItem(
      'shopnest-products',
      JSON.stringify(products)
    )
  }, [products])
  // Save User-Specific Cart
useEffect(() => {
  const userKey = getUserKey(currentUser)

  localStorage.setItem(
    `shopnest-cart-${userKey}`,
    JSON.stringify(cart)
  )
}, [cart, currentUser])


  // Save Orders
  useEffect(() => {
    localStorage.setItem(
      'shopnest-orders',
      JSON.stringify(orders)
    )
  }, [orders])


// Save User-Specific Wishlist
useEffect(() => {
  const userKey = getUserKey(currentUser)

  localStorage.setItem(
    `shopnest-wishlist-${userKey}`,
    JSON.stringify(wishlist)
  )
}, [wishlist])


  // Detect Login, Logout and Account Switching
  useEffect(() => {

    const handleAuthChange = () => {

      const user = JSON.parse(
        localStorage.getItem('shopnest-current-user')
      )

      setCurrentUser(user)

const userKey = getUserKey(user)

const savedCart = JSON.parse(
  localStorage.getItem(`shopnest-cart-${userKey}`)
) || []

setCart(savedCart)
     const savedWishlist = JSON.parse(
  localStorage.getItem(`shopnest-wishlist-${userKey}`)
) || []

setWishlist(savedWishlist)
    }

    window.addEventListener(
      'shopnest-auth-change',
      handleAuthChange
    )

    return () => {
      window.removeEventListener(
        'shopnest-auth-change',
        handleAuthChange
      )
    }

  }, [])


  // =====================================
  // 3. PRODUCT FUNCTIONS
  // =====================================

  // Add Product
  const addProduct = (product) => {
    setProducts(prev => [
      ...prev,
      { ...product, id: Date.now() }
    ])
  }

  // Update Product
  const updateProduct = (id, updatedProduct) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? { ...product, ...updatedProduct }
          : product
      )
    )
  }

  // Delete Product
  const deleteProduct = (id) => {
    setProducts(prev =>
      prev.filter(product => product.id !== id)
    )
  }


  // =====================================
  // 4. CART FUNCTIONS
  // =====================================

  // Add To Cart
  const addToCart = (product) => {
    setCart(prev => {

      const existing = prev.find(
        item => item.id === product.id
      )

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...prev,
        { ...product, quantity: 1 }
      ]
    })
  }

  // Remove From Cart
  const removeFromCart = (id) => {
    setCart(prev =>
      prev.filter(item => item.id !== id)
    )
  }

  // Update Cart Quantity
  const updateQuantity = (id, amount) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  // Clear Cart
  const clearCart = () => {
    setCart([])
  }


  // =====================================
  // 5. WISHLIST FUNCTIONS
  // =====================================

  // Add To Wishlist
  const addToWishlist = (product) => {

    const alreadyAdded = wishlist.some(
      item => item.id === product.id
    )

    if (alreadyAdded) {
      alert('Product is already in your wishlist!')
      return
    }

    setWishlist(prev => [
      ...prev,
      product
    ])

    alert('Product added to wishlist!')
  }

  // Remove From Wishlist
  const removeFromWishlist = (id) => {
    setWishlist(prev =>
      prev.filter(item => item.id !== id)
    )
  }


  // =====================================
  // 6. ORDER FUNCTIONS
  // =====================================

  // Place Order
  const placeOrder = (customer, cart) => {

    const total = cart.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    )

    const user = JSON.parse(
      localStorage.getItem('shopnest-current-user')
    )

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      customer,
      userId: user?.id,
      userEmail: user?.email,
      items: [...cart],
      total,
      status: 'Pending'
    }

    setOrders(prev => [
      ...prev,
      newOrder
    ])

    setCart([])
  }


  // Update Order Status
  const updateOrderStatus = (id, status) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id
          ? { ...order, status }
          : order
      )
    )
  }

  // Delete Order
  const deleteOrder = (id) => {
    setOrders(prev =>
      prev.filter(order => order.id !== id)
    )
  }


  // =====================================
  // 7. NAVBAR
  // =====================================

  return (
    <>

     {location.pathname !== '/admin' && (
  <Navbar
    cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
    wishlistCount={wishlist.length}
  />
)}


      {/* =====================================
          8. ALL ROUTES
      ===================================== */}

    <main className={location.pathname === '/admin' ? '' : 'pt-[70px]'}>

        <Routes>

          {/* Home */}
          <Route path="/" element={<Home addToCart={addToCart} addToWishlist={addToWishlist} wishlist={wishlist} products={products} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />} />
          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Contact */}
          <Route path="/contactus" element={<Contactus />} />

          {/* Signup */}
          <Route path="/signup" element={<Signup />} />

          {/* Shop */}
          <Route path="/product" element={<Productdetails addToCart={addToCart} addToWishlist={addToWishlist} wishlist={wishlist} products={products} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />} />

          {/* Individual Product */}
          <Route path="/product/:id" element={<Productview products={products} addToCart={addToCart} />} />

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Cart */}
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} />

          {/* Checkout */}
          <Route path="/checkout" element={<ProtectedRoute><Checkout cart={cart} clearCart={clearCart} placeOrder={placeOrder} /></ProtectedRoute>} />

          {/* Order Success */}
          <Route path="/order-success" element={<OrderSuccess />} />

          {/* Customer Orders */}
          <Route path="/my-orders" element={<ProtectedRoute><MyOrders orders={orders.filter(order => String(order.userId) === String(currentUser?.id) || order.userEmail?.toLowerCase() === currentUser?.email?.toLowerCase() || order.customer?.email?.toLowerCase() === currentUser?.email?.toLowerCase())} /></ProtectedRoute>} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminRoute><Admin orders={orders} updateOrderStatus={updateOrderStatus} deleteOrder={deleteOrder} products={products} addProduct={addProduct} updateProduct={updateProduct} deleteProduct={deleteProduct} /></AdminRoute>} />

          {/* Profile */}
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Wishlist */}
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist wishlist={wishlist} removeFromWishlist={removeFromWishlist} addToCart={addToCart} /></ProtectedRoute>} />

        </Routes>

      </main>
      {location.pathname !== '/admin' && <Footer />}

    </>
  )
}

export default App
