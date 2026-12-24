
import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShoppingBag, Plus, Minus, Zap, Star } from 'lucide-react'

const Productview = ({ products, addToCart }) => {

  // Navigation and Product ID
  const { id } = useParams()
  // Always open product details from the top
useEffect(() => {
  window.scrollTo(0, 0)
}, [id])
  const navigate = useNavigate()

  // Find Product
  const product = products.find(
    item => String(item.id) === id
  )

  // Product Images
  const productImages = product?.images?.length
    ? product.images
    : product?.image
      ? [product.image]
      : []

  // Selected Image State
  const [selectedImage, setSelectedImage] = useState('')

  useEffect(() => {
    setSelectedImage(productImages[0] || '')
  }, [product?.id, product?.image, product?.images])

  // Quantity State
  const [quantity, setQuantity] = useState(1)
  // Product Reviews
const [reviews, setReviews] = useState(() => {
  const savedReviews = JSON.parse(
    localStorage.getItem('shopnest-reviews') || '{}'
  )

  return savedReviews[product?.id] || []
})

const [reviewName, setReviewName] = useState('')
const [reviewText, setReviewText] = useState('')
const [reviewRating, setReviewRating] = useState(5)
// Average Product Rating
const averageRating = reviews.length
  ? (
      reviews.reduce((sum, review) => sum + review.rating, 0) /
      reviews.length
    ).toFixed(1)
  : '0.0'

  // Quantity Functions
  const increaseQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decreaseQuantity = () => {
    setQuantity(prev => Math.max(1, prev - 1))
  }

  // Add To Cart
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }

    alert(`${quantity} ${product.title} added to cart!`)
  }

  // Buy Now
  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }

    navigate('/checkout')
  }
  // Submit Product Review
const handleReviewSubmit = (e) => {
  e.preventDefault()

  if (!reviewName.trim() || !reviewText.trim()) {
    alert('Please enter your name and review.')
    return
  }

  const newReview = {
    id: Date.now(),
    name: reviewName.trim(),
    text: reviewText.trim(),
    rating: reviewRating,
    date: new Date().toLocaleDateString()
  }

  const updatedReviews = [...reviews, newReview]

  setReviews(updatedReviews)

  const allReviews = JSON.parse(
    localStorage.getItem('shopnest-reviews') || '{}'
  )

  allReviews[product.id] = updatedReviews

  localStorage.setItem(
    'shopnest-reviews',
    JSON.stringify(allReviews)
  )

  setReviewName('')
  setReviewText('')
  setReviewRating(5)

  alert('Review submitted successfully!')
}

  // Product Not Found
  if (!product) {
    return (
      <h1 className="text-center p-20 text-2xl">
        Product not found
      </h1>
    )
  }

  return (
    <section className="bg-[#F7F4EE] min-h-screen px-6 py-16">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Product Gallery */}
        <div>

          {/* Main Image */}
          <div className="bg-white rounded-3xl p-8 md:p-12 flex items-center justify-center overflow-hidden shadow-lg border border-[#E5DED1] group">
          

            <img
              src={selectedImage || product.image}
              alt={product.title}
           className="w-full h-[400px] object-contain transition-transform duration-700 group-hover:scale-110"
            />

          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-4 mt-5 flex-wrap">

            {productImages.map((image, index) => (

              <button
                key={index}
                onClick={() => setSelectedImage(image)}
             className={`w-20 h-20 bg-white rounded-xl p-2 border-2 shadow-sm transition-all duration-300 hover:-translate-y-1 ${
  selectedImage === image
    ? 'border-[#B69A65] shadow-md'
    : 'border-[#E5DED1] hover:border-[#B69A65]'
}`}
              >

                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-contain"
                />

              </button>

            ))}

          </div>

        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

       <p className="text-[#B69A65] uppercase tracking-[3px] text-xs font-bold mb-4">
  {product.category || 'General'}
</p>

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-[#191919] mb-5 leading-tight tracking-tight">
            {product.title}
          </h1>

          {/* Price */}
          <p className="text-3xl md:text-4xl font-semibold text-[#B69A65] mb-7 tracking-tight">
            ${Number(product.price).toFixed(2)}
          </p>

          {/* Description */}
         {/* Description */}
<p cclassName="text-gray-600 leading-8 text-base md:text-lg mb-9 max-w-xl">
  {product.description ||
    `Discover quality and style with our ${product.title}. A perfect addition to your collection.`}
</p>

          {/* Quantity Selector */}
          <div className="mb-8">

            <p className="font-semibold text-[#191919] mb-3">
              Quantity
            </p>

            <div className="flex items-center gap-5">

              <button
                onClick={decreaseQuantity}
               className="border border-[#E5DED1] p-3 rounded-xl hover:bg-[#191919] hover:text-white hover:border-[#191919] transition-all duration-300"
              >
                <Minus size={18} />
              </button>

              <span className="text-xl font-bold w-8 text-center">
                {quantity}
              </span>

              <button
                onClick={increaseQuantity}
                className="border border-[#B69A65] p-3 rounded-lg hover:bg-[#B69A65] hover:text-white transition"
              >
                <Plus size={18} />
              </button>

            </div>

          </div>

          {/* Total Price */}
          <div className="mb-8">

            <p className="text-gray-500 text-sm">
              Total Price
            </p>

            <p className="text-2xl font-bold text-[#191919]">
              ${(Number(product.price) * quantity).toFixed(2)}
            </p>

          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <button
              onClick={handleAddToCart}
             className="flex items-center justify-center gap-2 bg-[#191919] text-white py-4 rounded-xl font-semibold tracking-wide hover:bg-[#B69A65] hover:-translate-y-1 shadow-lg transition-all duration-300"
            >
              <ShoppingBag size={19} />
              Add To Cart
            </button>

            <button
              onClick={handleBuyNow}
             className="flex items-center justify-center gap-2 bg-[#B69A65] text-white py-4 rounded-xl font-semibold tracking-wide hover:bg-[#191919] hover:-translate-y-1 shadow-lg transition-all duration-300"
            >
              <Zap size={19} />
              Buy Now
            </button>

          </div>

        </div>
{/* Customer Reviews */}
<div className="md:col-span-2 mt-14 bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-[#E5DED1]">

  <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#191919] mb-7 tracking-tight">
    Customer Reviews
  </h2>
<div className="flex items-center gap-3 mb-8 bg-[#F7F4EE] w-fit px-5 py-3 rounded-xl">
  <Star className="fill-[#B69A65] text-[#B69A65]" />
  <span className="font-bold text-lg">{averageRating}/5</span>
  <span className="text-gray-500">
    ({reviews.length} reviews)
  </span>
</div>

  <form onSubmit={handleReviewSubmit} className="space-y-5">

    {/* Customer Name */}
    <input
      type="text"
      placeholder="Your Name"
      value={reviewName}
      onChange={(e) => setReviewName(e.target.value)}
      className="w-full border border-[#E5DED1] rounded-xl px-4 py-4 outline-none focus:border-[#B69A65] focus:ring-2 focus:ring-[#B69A65]/10 transition-all"
    />

    {/* Star Rating */}
    <div>
      <p className="font-semibold mb-2">Your Rating</p>

      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setReviewRating(star)}
          >
            <Star
              size={28}
              className={
                star <= reviewRating
                  ? 'fill-[#B69A65] text-[#B69A65]'
                  : 'text-gray-300'
              }
            />
          </button>
        ))}
      </div>
    </div>

    {/* Review Text */}
    <textarea
      placeholder="Write your review..."
      rows="4"
      value={reviewText}
      onChange={(e) => setReviewText(e.target.value)}
      className="w-full border border-[#E5DED1] rounded-xl px-4 py-4 outline-none focus:border-[#B69A65] focus:ring-2 focus:ring-[#B69A65]/10 transition-all resize-none"
    />

    <button
      type="submit"
      cclassName="bg-[#191919] text-white px-9 py-4 rounded-xl font-semibold tracking-wide hover:bg-[#B69A65] hover:-translate-y-1 shadow-md transition-all duration-300"
    >
      Submit Review
    </button>

  </form>
  {/* Display Reviews */}
<div className="mt-10 space-y-5">

  <h3 className="text-xl font-serif font-bold text-[#191919]">
    All Reviews ({reviews.length})
  </h3>

  {reviews.length === 0 ? (

    <p className="text-gray-500">
      No reviews yet. Be the first to review this product!
    </p>

  ) : (

    reviews.map((review) => (

      <div
        key={review.id}
      className="border border-[#E5DED1] rounded-2xl p-6 hover:shadow-md transition-all duration-300"
      >

        <div className="flex justify-between items-center flex-wrap gap-3">

          <h4 className="text-2xl font-serif font-semibold text-[#191919] tracking-tight">
            {review.name}
          </h4>

          <span className="text-sm text-gray-400">
            {review.date}
          </span>

        </div>

        <div className="flex gap-1 my-3">

          {[1, 2, 3, 4, 5].map((star) => (

            <Star
              key={star}
              size={17}
              className={
                star <= review.rating
                  ? 'fill-[#B69A65] text-[#B69A65]'
                  : 'text-gray-300'
              }
            />

          ))}

        </div>

        <p className="text-gray-600 leading-7">
          {review.text}
        </p>

      </div>

    ))

  )}

</div>

</div>
      </div>

    </section>
  )
}

export default Productview
