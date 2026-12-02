<<<<<<< HEAD
import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { fetchCategories, fetchProducts } from "../api/product"
import LoadingPage from "./LoadingPage"

export default function HomePage() {
  const [state, setState] = useState({
    status: "loading",
    categories: [],
    products: [],
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    // ✅ PARALLEL — both requests start at the same time
    Promise.all([
      fetchCategories({ signal: controller.signal }),
      fetchProducts({ limit: 8, signal: controller.signal }),
    ])
      .then((results) => {
        const categories = results[0]
        const productsRes = results[1]
        setState({
          status: "success",
          categories: categories,
          products: productsRes.products,
          error: null,
        })
      })
      .catch((error) => {
        if (axios.isCancel(error)) return
        setState(function (s) {
          return { ...s, status: "error", error: error }
        })
      })

    return () => controller.abort()
  }, [])

  if (state.status === "loading") {
    return <LoadingPage title="Loading home...">Please wait while we fetch the data.</LoadingPage>
  }
  if (state.status === "error") return <p className="p-4 text-red-500">Error: {state.error.message}</p>

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="bg-green-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-3/5 text-center md:text-left">
            <span className="inline-block bg-green-500 text-green-50 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
              Welcome to Mini Shop
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Discover your next <br className="hidden md:block" /> favorite thing.
            </h1>
            <p className="text-lg text-green-100 mb-8 max-w-lg mx-auto md:mx-0">
              Browse curated products across {state.categories.length} categories.
              Fresh picks, honest prices, zero fuss.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link
                to="/products"
                className="bg-white text-green-700 font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-200"
              >
                Shop all products
              </Link>
              <Link
                to="/categories"
                className="bg-green-700 border border-green-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-800 transition duration-200"
              >
                Browse categories
              </Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center hidden md:flex">
            <div className="text-[150px] leading-none drop-shadow-2xl">
              🛍️
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING CATEGORIES BAR */}
      <section className="max-w-6xl mx-auto px-4 relative -mt-8 z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Popular categories</h2>
            <Link to="/categories" className="text-sm font-semibold text-green-600 hover:text-green-800">
              See all →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {state.categories.slice(0, 12).map((c) => (
              <Link
                key={c}
                to={`/products?category=${encodeURIComponent(c)}`}
                className="bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition duration-200"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT GRID */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Featured products</h2>
            <p className="text-gray-500 mt-2">Hand-picked favorites this week</p>
          </div>
          <Link
            to="/products"
            className="text-green-600 font-semibold hover:underline whitespace-nowrap hidden sm:block"
          >
            View all products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {state.products.map((p) => {
            const image = p.thumbnail || (p.images && p.images[0])
            const discounted = p.price * (1 - p.discountPercentage / 100)
            
            return (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image Container */}
                <div className="relative bg-gray-50 h-56 overflow-hidden flex items-center justify-center p-4">
                  <img
                    src={image}
                    alt={p.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition duration-300 ease-in-out"
                  />
                  {p.discountPercentage > 0 && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                      {Math.round(p.discountPercentage)}% OFF
                    </span>
                  )}
                </div>

                {/* Content Container */}
                <div className="p-5 flex flex-col flex-1 border-t border-gray-50">
                  <p className="text-xs uppercase tracking-wider text-green-600 font-bold mb-2">
                    {p.category}
                  </p>
                  <Link
                    to={`/products/${p.id}`}
                    className="text-lg font-bold text-gray-900 hover:text-green-600 transition duration-200 leading-tight mb-2"
                  >
                    {p.title}
                  </Link>
                  <p className="text-sm text-gray-500 flex-1">
                    {p.description.substring(0, 60)}...
                  </p>

                  {/* Price and Rating */}
                  <div className="flex items-center justify-between mt-4 mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-gray-900">
                        ${discounted.toFixed(2)}
                      </span>
                      {p.discountPercentage > 0 && (
                        <span className="text-sm text-gray-400 line-through">
                          ${p.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-sm font-medium text-yellow-500 bg-yellow-50 px-2 py-1 rounded-md">
                      ⭐ {p.rating}
                    </div>
                  </div>

                  <Link
                    to={`/products/${p.id}`}
                    className="w-full block text-center bg-gray-900 hover:bg-green-600 text-white text-sm font-bold py-2.5 rounded-lg transition-colors duration-200"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. BOTTOM FEATURES BAR */}
      <section className="bg-white border-t border-gray-100 py-10 mt-auto">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <span className="text-3xl mb-2 block">🚚</span>
            <h3 className="font-bold text-gray-900">Fast Delivery</h3>
            <p className="text-sm text-gray-500 mt-1">Ships within 24 hours</p>
          </div>
          <div>
            <span className="text-3xl mb-2 block">🔒</span>
            <h3 className="font-bold text-gray-900">Secure Checkout</h3>
            <p className="text-sm text-gray-500 mt-1">Your data is always safe</p>
          </div>
          <div>
            <span className="text-3xl mb-2 block">↩️</span>
            <h3 className="font-bold text-gray-900">Easy Returns</h3>
            <p className="text-sm text-gray-500 mt-1">30-day money back guarantee</p>
          </div>
        </div>
      </section>
    </div>
  )
=======
// import { ProductQuerry } from "../hooks/ProductQuerry";

import { ProductQuerry } from "../hooks/ProductQuerry";

export default function HomePage() {
    return (
        <>
        <ProductQuerry />
        </>
    )
>>>>>>> c3b9884d7fbe1aa56917c0f001c464b4ff478757
}