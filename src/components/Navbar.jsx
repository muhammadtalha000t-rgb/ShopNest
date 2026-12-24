
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, UserRound, ShoppingBag, Heart, Menu, X } from 'lucide-react'

const Navbar = ({ cartCount = 0, wishlistCount = 0 }) => {
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem('shopnest-current-user')) || null
  })

  const handleSearch = (e) => {
    e.preventDefault()

    if (!searchTerm.trim()) return

    navigate('/product', {
      state: {
        searchQuery: searchTerm,
        scrollToProducts: true
      }
    })

    setSearchOpen(false)
    setSearchTerm('')
  }

  useEffect(() => {
    const updateUser = () => {
      setCurrentUser(
        JSON.parse(localStorage.getItem('shopnest-current-user')) || null
      )
    }

    window.addEventListener('shopnest-auth-change', updateUser)

    return () => {
      window.removeEventListener('shopnest-auth-change', updateUser)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('shopnest-current-user')
    setCurrentUser(null)
    window.dispatchEvent(new Event('shopnest-auth-change'))
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <nav className="fixed inset-x-0 top-0 z-[9999] w-full bg-[#F7F4EE] border-b border-[#E5DED1]">

      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo + Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-[#191919]"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          <Link
            to="/"
            className="text-2xl font-serif font-bold tracking-wide text-[#191919]"
          >
            Shop<span className="text-[#B69A65]">Nest.</span>
          </Link>

        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-4 text-sm font-medium text-[#333]">

          <Link to="/" className="hover:text-[#B69A65] transition">Home</Link>
          <Link to="/product" className="hover:text-[#B69A65] transition">Shop</Link>
          <Link to="/about" className="hover:text-[#B69A65] transition">About</Link>
          <Link to="/contactus" className="hover:text-[#B69A65] transition">Contact</Link>
          <Link to="/my-orders" className="hover:text-[#B69A65] transition">My Orders</Link>
          <Link to="/admin" className="hover:text-[#B69A65] transition">Admin</Link>

          {currentUser && (
            <Link
              to="/wishlist"
              className="relative hover:text-red-500 transition"
              title="My Wishlist"
            >
              <Heart size={22} />

              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            </Link>
          )}

        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-3 lg:gap-4 shrink-0">

          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="hover:text-[#B69A65] cursor-pointer"
          >
            <Search size={21} />
          </button>

          {currentUser ? (
            <div className="hidden lg:flex items-center gap-3">

              <span className="text-sm font-medium">
                Hi, {currentUser.name}
              </span>

              <Link
                to="/profile"
                className="text-sm font-semibold hover:text-[#B69A65]"
              >
                My Profile
              </Link>

              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-[#B69A65] hover:underline"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link to="/login" className="hover:text-[#B69A65]">
              <UserRound size={21} />
            </Link>
          )}

          {currentUser && (
            <Link
              to="/profile"
              className="lg:hidden hover:text-[#B69A65]"
            >
              <UserRound size={21} />
            </Link>
          )}

          <Link to="/cart" className="relative hover:text-[#B69A65]">
            <ShoppingBag size={22} />

            <span className="absolute -top-2 -right-3 bg-[#B69A65] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

          {!currentUser && (
            <Link
              to="/signup"
              className="hidden lg:block bg-[#191919] text-white px-4 py-2.5 text-sm hover:bg-[#B69A65] transition"
            >
              Sign Up
            </Link>
          )}

        </div>

      </div>

      {/* Search Input */}
      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="px-6 py-4 border-t border-[#E5DED1] bg-[#F7F4EE]"
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full max-w-2xl mx-auto block border border-[#E5DED1] bg-white px-4 py-3 outline-none focus:border-[#B69A65]"
          />
        </form>
      )}

      {/* Mobile and Tablet Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#F7F4EE] border-t border-[#E5DED1] px-6 py-5 flex flex-col gap-5 text-sm font-medium text-[#333]">

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/product" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/contactus" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/my-orders" onClick={() => setMenuOpen(false)}>My Orders</Link>
          <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>

          {currentUser && (
            <>
              <Link to="/wishlist" onClick={() => setMenuOpen(false)}>My Wishlist</Link>
              <Link to="/profile" onClick={() => setMenuOpen(false)}>My Profile</Link>

              <button
                onClick={handleLogout}
                className="text-left text-[#B69A65]"
              >
                Logout
              </button>
            </>
          )}

          {!currentUser && (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </>
          )}

        </div>
      )}

    </nav>
  )
}

export default Navbar
