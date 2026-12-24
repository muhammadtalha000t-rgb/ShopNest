
import React, { useState } from 'react'
import { useEffect } from 'react'

const Profile = () => {

  useEffect(() => {
  window.scrollTo(0, 0)
}, [])

  const currentUser = JSON.parse(
    localStorage.getItem('shopnest-current-user')
  )

  const [name, setName] = useState(currentUser?.name || '')
  const [email, setEmail] = useState(currentUser?.email || '')

  const handleUpdate = (e) => {
    e.preventDefault()

    const updatedUser = {
      ...currentUser,
      name,
      email: email.trim().toLowerCase()
    }

    localStorage.setItem(
      'shopnest-current-user',
      JSON.stringify(updatedUser)
    )

    const users = JSON.parse(
      localStorage.getItem('shopnest-users')
    ) || []

    const updatedUsers = users.map(user =>
      user.id === currentUser.id
        ? { ...user, name, email: updatedUser.email }
        : user
    )

    localStorage.setItem(
      'shopnest-users',
      JSON.stringify(updatedUsers)
    )

    window.dispatchEvent(new Event('shopnest-auth-change'))

    alert('Profile updated successfully!')
  }

  return (
    <section className="min-h-screen bg-[#F7F4EE] px-6 py-16">

      <div className="max-w-4xl mx-auto">

        <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-3">
          My Account
        </p>

        <h1 className="text-4xl font-serif text-[#191919] mb-10">
          My Profile
        </h1>

        <form
          onSubmit={handleUpdate}
          className="bg-white border border-[#E5DED1] rounded-xl p-8 shadow-sm"
        >

          <h2 className="text-2xl font-serif mb-8">
            Account Information
          </h2>

          <div className="space-y-6">

            <div>
              <label className="block text-sm mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-[#B69A65]"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-[#B69A65]"
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="mt-8 bg-[#191919] text-white px-8 py-3 rounded-lg hover:bg-[#B69A65] transition"
          >
            Save Changes
          </button>

        </form>

      </div>

    </section>
  )
}

export default Profile
