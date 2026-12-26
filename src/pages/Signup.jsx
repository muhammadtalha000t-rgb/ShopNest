
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserRound, Mail, LockKeyhole, ArrowRight } from 'lucide-react'

const Signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    const users = JSON.parse(localStorage.getItem('shopnest-users')) || []

    const existingUser = users.find(
      user => user.email === email.trim().toLowerCase()
    )

    if (existingUser) {
      alert('This email is already registered!')
      return
    }

    const newUser = {
      id: Date.now(),
      name,
      email: email.trim().toLowerCase(),
      password,
      joinedAt: new Date().toISOString()
    }

    localStorage.setItem(
      'shopnest-users',
      JSON.stringify([...users, newUser])
    )

    alert('Account created successfully! Please login.')
    navigate('/login')
  }

  return (
    <section className="min-h-[calc(100vh-85px)] bg-[#F7F4EE] flex items-center justify-center px-5 py-3">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white shadow-xl rounded-2xl overflow-hidden">

        {/* Left Side */}
        <div className="bg-[#191919] text-white p-6 md:p-8 flex flex-col justify-center">
          <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-5">
            Join ShopNest
          </p>

          <h1 className="text-4xl md:text-5xl font-serif leading-tight">
            Discover Your
            <br />
            <span className="italic text-[#B69A65]">Own Style.</span>
          </h1>

          <p className="text-gray-400 mt-4 leading-7">
            Create your account and explore timeless essentials,
            premium accessories and a better shopping experience.
          </p>

          <div className="mt-6 border-t border-gray-700 pt-6">
            <p className="text-sm text-gray-400">
              Your style journey starts here.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-5 md:p-7">
          <div className="mb-4">
            <h2 className="text-3xl font-serif font-bold text-[#191919]">
              Create Account
            </h2>
            <p className="text-gray-500 mt-2">
              Fill in your details to get started.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-2">

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>
              <div className="flex items-center border border-[#E5DED1] rounded-lg px-4">
                <UserRound size={19} className="text-[#B69A65]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full p-2.5 outline-none bg-transparent text-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>
              <div className="flex items-center border border-[#E5DED1] rounded-lg px-4">
                <Mail size={19} className="text-[#B69A65]" />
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
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>
              <div className="flex items-center border border-[#E5DED1] rounded-lg px-4">
                <LockKeyhole size={19} className="text-[#B69A65]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>
              <div className="flex items-center border border-[#E5DED1] rounded-lg px-4">
                <LockKeyhole size={19} className="text-[#B69A65]" />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#191919] text-white py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-[#B69A65] transition"
            >
              Create Account <ArrowRight size={18} />
            </button>

          </form>

          <p className="text-center text-gray-500 mt-4 text-sm">
            Already have an account?
            <Link to="/login" className="text-[#B69A65] font-semibold ml-2">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Signup
