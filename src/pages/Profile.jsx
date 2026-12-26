import React, { useState, useEffect } from 'react'
import { LockKeyhole, Eye, EyeOff } from 'lucide-react'
const Profile = () => {

  useEffect(() => {
  window.scrollTo(0, 0)
}, [])

  const currentUser = JSON.parse(
    localStorage.getItem('shopnest-current-user')
  )

  const [name, setName] = useState(currentUser?.name || '')
  const [email, setEmail] = useState(currentUser?.email || '')
  const [profileImage, setProfileImage] = useState(
  currentUser?.profileImage || ''
)
  const [currentPassword, setCurrentPassword] = useState('')
const [newPassword, setNewPassword] = useState('')
const [confirmPassword, setConfirmPassword] = useState('')

const [showPasswords, setShowPasswords] = useState(false)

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
  const handleImageUpload = (e) => {
  const file = e.target.files[0]

  if (!file) return

  if (!file.type.startsWith('image/')) {
    alert('Please select a valid image!')
    return
  }

  if (file.size > 2 * 1024 * 1024) {
    alert('Image must be smaller than 2MB!')
    return
  }

  const reader = new FileReader()

  reader.onloadend = () => {
    const imageData = reader.result

    const updatedUser = {
      ...currentUser,
      profileImage: imageData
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
        ? { ...user, profileImage: imageData }
        : user
    )

    localStorage.setItem(
      'shopnest-users',
      JSON.stringify(updatedUsers)
    )

    setProfileImage(imageData)

    window.dispatchEvent(new Event('shopnest-auth-change'))

    alert('Profile picture updated successfully!')
  }

  reader.readAsDataURL(file)
}
const handleRemovePhoto = () => {
  const updatedUser = {
    ...currentUser,
    profileImage: ''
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
      ? { ...user, profileImage: '' }
      : user
  )

  localStorage.setItem(
    'shopnest-users',
    JSON.stringify(updatedUsers)
  )

  setProfileImage('')

  window.dispatchEvent(new Event('shopnest-auth-change'))

  alert('Profile picture removed successfully!')
}
 const handleChangePassword = (e) => {
  e.preventDefault()

  const users = JSON.parse(
    localStorage.getItem('shopnest-users')
  ) || []

  const existingUser = users.find(
    user => user.id === currentUser.id
  )

  if (!existingUser || existingUser.password !== currentPassword) {
    alert('Current password is incorrect!')
    return
  }

  if (newPassword.length < 6) {
    alert('New password must be at least 6 characters!')
    return
  }

  if (newPassword !== confirmPassword) {
    alert('New passwords do not match!')
    return
  }

  const updatedUsers = users.map(user =>
    user.id === currentUser.id
      ? { ...user, password: newPassword }
      : user
  )

  localStorage.setItem(
    'shopnest-users',
    JSON.stringify(updatedUsers)
  )

  setCurrentPassword('')
  setNewPassword('')
  setConfirmPassword('')

  alert('Password changed successfully!')
}
  return (
    <section className="min-h-screen bg-[#F7F4EE] px-6 py-16">

      <div className="max-w-4xl mx-auto">

        <p className="text-[#B69A65] uppercase tracking-[4px] text-sm mb-3">
          My Account
        </p>

   
<div className="flex items-center gap-5 mb-10">

  {/* Profile Picture */}
  <div className="flex flex-col items-center gap-2">

    <div className="w-24 h-24 rounded-full overflow-hidden bg-[#191919] text-[#B69A65] flex items-center justify-center text-3xl font-serif font-bold border-2 border-[#B69A65] shrink-0">

      {profileImage ? (
        <img
          src={profileImage}
          alt="Profile"
          className="w-full h-full object-cover object-center"
        />
      ) : (
        name
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map(word => word[0]?.toUpperCase())
          .join('')
      )}

    </div>

    {/* Change Photo */}
    <label className="text-sm text-[#B69A65] font-semibold cursor-pointer hover:underline">
      Change Photo

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </label>

    {/* Remove Photo */}
    {profileImage && (
      <button
        type="button"
        onClick={handleRemovePhoto}
        className="text-xs text-red-500 font-semibold hover:underline"
      >
        Remove Photo
      </button>
    )}

  </div>

  {/* Profile Details */}
  <div>
    <h1 className="text-4xl font-serif text-[#191919]">
      My Profile
    </h1>

    <p className="text-gray-500 mt-1">
      Welcome back, {name}
    </p>

    <p className="text-sm text-gray-400 mt-2">
      Member since: {
        currentUser?.joinedAt
          ? new Date(currentUser.joinedAt).toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric'
            })
          : 'Date not available'
      }
    </p>
  </div>

</div>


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


<form
  onSubmit={handleChangePassword}
  className="bg-white border border-[#E5DED1] rounded-xl p-8 shadow-sm mt-8"
>
  <h2 className="text-2xl font-serif mb-8">
    Change Password
  </h2>

  <div className="space-y-6">

    {/* Current Password */}
    <div>
      <label className="block text-sm mb-2">
        Current Password
      </label>

      <div className="relative">
        <input
          type={showPasswords ? 'text' : 'password'}
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="Enter current password"
          className="w-full border border-gray-300 p-3 pr-12 rounded-lg outline-none focus:border-[#B69A65]"
          required
        />

        <button
          type="button"
          onClick={() => setShowPasswords(!showPasswords)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {showPasswords ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>

    {/* New Password */}
    <div>
      <label className="block text-sm mb-2">
        New Password
      </label>

      <div className="relative">
        <input
          type={showPasswords ? 'text' : 'password'}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Enter new password"
          minLength={6}
          className="w-full border border-gray-300 p-3 pr-12 rounded-lg outline-none focus:border-[#B69A65]"
          required
        />

        <button
          type="button"
          onClick={() => setShowPasswords(!showPasswords)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {showPasswords ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>

    {/* Confirm New Password */}
    <div>
      <label className="block text-sm mb-2">
        Confirm New Password
      </label>

      <div className="relative">
        <input
          type={showPasswords ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm new password"
          minLength={6}
          className="w-full border border-gray-300 p-3 pr-12 rounded-lg outline-none focus:border-[#B69A65]"
          required
        />

        <button
          type="button"
          onClick={() => setShowPasswords(!showPasswords)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {showPasswords ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>

  </div>

  <button
    type="submit"
    className="mt-8 bg-[#191919] text-white px-8 py-3 rounded-lg hover:bg-[#B69A65] transition"
  >
    Update Password
  </button>
</form>



      </div>

    </section>
  )
}

export default Profile
