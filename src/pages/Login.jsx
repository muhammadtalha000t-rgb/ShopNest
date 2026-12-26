
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserRound, LockKeyhole, ArrowRight } from 'lucide-react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    const users = JSON.parse(localStorage.getItem('shopnest-users')) || []

    const loggedInUser = users.find(
      user =>
        user.email === email.trim().toLowerCase() &&
        user.password === password
    )

    if (!loggedInUser) {
      alert('Invalid email or password!')
      return
    }

    // Assign admin role to your admin account
    const isAdmin =
      loggedInUser.email === 'muhammadtalha000t@gmail.com'

    const updatedUser = {
      ...loggedInUser,
      role: isAdmin ? 'admin' : loggedInUser.role || 'user'
    }

    // Save updated role in users list
    const updatedUsers = users.map(user =>
      user.id === loggedInUser.id ? updatedUser : user
    )

    localStorage.setItem(
      'shopnest-users',
      JSON.stringify(updatedUsers)
    )

    // Save logged-in user with role
    localStorage.setItem(
      'shopnest-current-user',
      JSON.stringify({
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        joinedAt: updatedUser.joinedAt,
        role: updatedUser.role
      })
    )

    window.dispatchEvent(new Event('shopnest-auth-change'))

    alert('Login successful! Welcome to ShopNest.')

    navigate('/')
  }

  return (
    <section className="min-h-[calc(100vh-85px)] bg-[#F7F4EE] flex items-center justify-center px-5 py-6">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white shadow-xl rounded-2xl overflow-hidden">

        {/* Left Side */}
        <div className="bg-[#191919] text-white p-7 md:p-9 flex flex-col justify-center">
          <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-5">
            Welcome Back
          </p>

          <h1 className="text-4xl md:text-5xl font-serif leading-tight">
            Style Begins <br />
            With <span className="italic text-[#B69A65]">You.</span>
          </h1>

          <p className="text-gray-400 mt-6 leading-7">
            Sign in to explore timeless essentials and discover
            your favourite products at ShopNest.
          </p>

          <div className="mt-6 border-t border-gray-700 pt-6">
            <p className="text-sm text-gray-400">
              Experience shopping with elegance.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-7 md:p-9">
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-bold text-[#191919]">
              Login
            </h2>
            <p className="text-gray-500 mt-2">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#191919] mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-[#E5DED1] rounded-lg px-4">
                <UserRound size={19} className="text-[#B69A65]" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#191919] mb-2">
                Password
              </label>

              <div className="flex items-center border border-[#E5DED1] rounded-lg px-4">
                <LockKeyhole size={19} className="text-[#B69A65]" />

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="accent-[#B69A65]" />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-[#B69A65] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#191919] text-white py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-[#B69A65] transition"
            >
              Login <ArrowRight size={18} />
            </button>

          </form>

          <p className="text-center text-gray-500 mt-5 text-sm">
            Don't have an account?

            <Link
              to="/signup"
              className="text-[#B69A65] font-semibold ml-2"
            >
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </section>
  )
}

export default Login
