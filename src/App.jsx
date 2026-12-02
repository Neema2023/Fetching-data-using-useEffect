import { useState, useEffect } from "react"
import { Link, Route, Routes, useParams } from "react-router-dom"
import axios from "axios"
import { ErrorBoundary } from "react-error-boundary"
// Keep your old hooks for Home and Categories
import { useFetchCategories } from "./hooks/useFetchCategories"
import { useUrlParam } from "./hooks/useUrlState"
import { useDelayedFlag } from "./hooks/useDelayedFlag"
// Add the new React Query hooks for Products
import { useProductsQuery, useProductQuery, useCreateProductQuery } from "./hooks/useProductsQuery"
import { fetchCategories, fetchProducts, deleteProduct } from "./api/product"
import { ProductGridSkeleton, ProductDetailsSkeleton } from "./components/Skeletons"
import { ErrorState, EmptyState } from "./components/States"
import ReviewsWidget from "./components/ReviewsWidget"

/* ============================================================
   HOME PAGE (Unchanged from Day 2 — Keep your beautiful design!)
   ============================================================ */
function HomePage() {
  const [state, setState] = useState({
    status: "loading",
    categories: [],
    products: [],
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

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
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <ProductGridSkeleton count={8} />
      </div>
    )
  }
  
  if (state.status === "error") return <div className="p-8"><ErrorState error={state.error} onRetry={() => window.location.reload()} /></div>

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-green-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-3/5 text-center md:text-left">
            <span className="inline-block bg-green-500 text-green-50 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">Welcome to Mini Shop</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">Discover your next <br className="hidden md:block" /> favorite thing.</h1>
            <p className="text-lg text-green-100 mb-8 max-w-lg mx-auto md:mx-0">Browse curated products across {state.categories.length} categories. Fresh picks, honest prices, zero fuss.</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link to="/products" className="bg-white text-green-700 font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-200">Shop all products</Link>
              <Link to="/categories" className="bg-green-700 border border-green-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-800 transition duration-200">Browse categories</Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center hidden md:flex"><div className="text-[150px] leading-none drop-shadow-2xl">🛍️</div></div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 relative -mt-8 z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Popular categories</h2>
            <Link to="/categories" className="text-sm font-semibold text-green-600 hover:text-green-800">See all →</Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {state.categories.slice(0, 12).map((c) => (
              <Link key={c} to={`/products?category=${encodeURIComponent(c)}`} className="bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition duration-200">{c}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Featured products</h2>
            <p className="text-gray-500 mt-2">Hand-picked favorites this week</p>
          </div>
          <Link to="/products" className="text-green-600 font-semibold hover:underline whitespace-nowrap hidden sm:block">View all products →</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {state.products.map((p) => {
            const imageUrl = p.thumbnail || (p.images && p.images[0])
            const discounted = p.price * (1 - p.discountPercentage / 100)
            return (
              <div key={p.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col overflow-hidden group">
                <div className="relative bg-gray-50 h-56 overflow-hidden flex items-center justify-center p-4">
                  <img src={imageUrl} alt={p.title} className="w-full h-full object-contain group-hover:scale-110 transition duration-300 ease-in-out" />
                  {p.discountPercentage > 0 && <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">{Math.round(p.discountPercentage)}% OFF</span>}
                </div>
                <div className="p-5 flex flex-col flex-1 border-t border-gray-50">
                  <p className="text-xs uppercase tracking-wider text-green-600 font-bold mb-2">{p.category}</p>
                  <Link to={`/products/${p.id}`} className="text-lg font-bold text-gray-900 hover:text-green-600 transition duration-200 leading-tight mb-2">{p.title}</Link>
                  <p className="text-sm text-gray-500 flex-1">{p.description.substring(0, 60)}...</p>
                  <div className="flex items-center justify-between mt-4 mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-gray-900">${discounted.toFixed(2)}</span>
                      {p.discountPercentage > 0 && <span className="text-sm text-gray-400 line-through">${p.price.toFixed(2)}</span>}
                    </div>
                    <div className="flex items-center text-sm font-medium text-yellow-500 bg-yellow-50 px-2 py-1 rounded-md">⭐ {p.rating}</div>
                  </div>
                  <Link to={`/products/${p.id}`} className="w-full block text-center bg-gray-900 hover:bg-green-600 text-white text-sm font-bold py-2.5 rounded-lg transition-colors duration-200">View Details</Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

/* ============================================================
   PRODUCTS PAGE — Now using React Query!
   ============================================================ */
function PageProducts() {
  const [category] = useUrlParam("category", "")
  const [page, setPage] = useUrlParam("page", 1, Number)
  const limit = 12
  const skip = (page - 1) * limit

  // 1. React Query replaces the old useProducts hook here
  const { data, isPending, isError, error, isFetching, refetch } = useProductsQuery({ category: category || undefined, limit, skip })
  
  // 2. React Query mutation for adding products
  const createMutation = useCreateProductQuery()

  const [products, setProducts] = useState(null)
  const [form, setForm] = useState({ title: "", price: "" })
  const [saving, setSaving] = useState(false)

  // Sync React Query data into local state so we can still optimistic-delete
  useEffect(() => {
    if (data) setProducts(data.products)
  }, [data])

  function handleAdd(e) {
    e.preventDefault()
    setSaving(true)
    // React Query handles the API call
    createMutation.mutate(
      { title: form.title, price: Number(form.price) },
      {
        onSuccess: () => {
          setForm({ title: "", price: "" })
          setSaving(false)
        },
        onError: (err) => {
          alert(err.message)
          setSaving(false)
        }
      }
    )
  }

  async function handleDelete(id) {
    const previous = products
    setProducts(function (prev) { return (prev || []).filter((p) => p.id !== id) })
    try {
      await deleteProduct(id)
    } catch (e) {
      setProducts(previous)
      alert("Couldn't delete. Please try again.")
    }
  }

  // 3. React Query states: isPending means first load, isFetching means background refresh
  if (isPending) return <div className="p-4 max-w-6xl mx-auto mt-8"><ProductGridSkeleton /></div>
  if (isError) return <div className="p-4"><ErrorState error={error} onRetry={refetch} /></div>

  return (
    <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Refreshing content wrapper (kept from Day 2) */}
      <section className={`w-full max-w-6xl mt-8 transition-opacity duration-300 ${isFetching ? 'opacity-50' : 'opacity-100'}`} aria-busy={isFetching}>
        
        {/* React Query Devtools will show you this query refreshing in the background! */}
        {isFetching && <div className="fixed top-20 right-8 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg z-50 animate-pulse">Refreshing...</div>}

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-bold mb-4">Add a New Product</h2>
          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
            <input className="border border-gray-300 p-3 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Product title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <input className="border border-gray-300 p-3 rounded-lg w-full sm:w-32 focus:outline-none focus:ring-2 focus:ring-green-500" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <button className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg disabled:opacity-50 transition" disabled={saving || createMutation.isPending}>
              {saving || createMutation.isPending ? "Saving..." : "Add product"}
            </button>
          </form>
          {createMutation.isError && <p className="text-red-500 mt-2">{createMutation.error.message}</p>}
        </div>

        {category && (
          <div className="mb-6 flex items-center gap-2">
            <span className="text-gray-600">Filtering by:</span>
            <span className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full text-sm">{category}</span>
            <Link to="/products" className="text-red-500 hover:underline text-sm ml-2">Clear filter</Link>
          </div>
        )}

        {products && products.length === 0 ? (
          <EmptyState 
            title="No products found" 
            description="We couldn't find any products matching your current filters." 
            action={<Link to="/products" className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition">Clear Filters</Link>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(products || []).map((product) => {
              const imageUrl = product.thumbnail || (product.images && product.images[0])
              return (
                <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col overflow-hidden group">
                  <div className="relative bg-gray-50 h-48 overflow-hidden flex items-center justify-center p-4">
                    <img src={imageUrl} alt={product.title} className="w-full h-full object-contain group-hover:scale-110 transition duration-300" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs uppercase text-green-600 font-bold mb-1">{product.category}</p>
                    <Link to={`/products/${product.id}`} className="font-bold text-gray-900 hover:text-green-600 line-clamp-2">{product.title}</Link>
                    <p className="text-sm text-gray-500 mt-2 flex-1 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mt-4 mb-4">
                      <span className="text-xl font-extrabold text-gray-900">${product.price}</span>
                      <span className="text-sm text-yellow-500 bg-yellow-50 px-2 py-1 rounded-md">⭐ {product.rating}</span>
                    </div>
                    <div className="flex gap-2 mt-auto">
                      <Link to={`/products/${product.id}`} className="flex-1 text-center bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold py-2 rounded-lg transition">View</Link>
                      <button onClick={() => handleDelete(product.id)} className="bg-red-50 text-red-600 hover:bg-red-100 font-bold text-sm px-4 py-2 rounded-lg transition">Delete</button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Pagination */}
        {data && products && products.length > 0 && (
          <div className="flex justify-center gap-2 mt-12 mb-8 items-center">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="border border-gray-300 px-4 py-2 rounded-lg font-semibold disabled:opacity-40 hover:bg-gray-50">Prev</button>
            <span className="px-4 py-2 font-bold">Page {page}</span>
            <button onClick={() => setPage(page + 1)} disabled={skip + limit >= data.total} className="border border-gray-300 px-4 py-2 rounded-lg font-semibold disabled:opacity-40 hover:bg-gray-50">Next</button>
          </div>
        )}
      </section>
    </div>
  )
}

/* ============================================================
   DETAILS PAGE — Now using React Query + Dependent Query
   ============================================================ */
function PageDetails() {
  const { id } = useParams()
  // 1. React Query replaces the old useProduct hook
  const { data, isPending, isError, error, refetch } = useProductQuery(id)

  // 2. Dependent Query: only runs when we have the product's category
  const { data: relatedProducts, isPending: isRelatedPending } = useProductsQuery({
    category: data?.category,
    limit: 4,
    skip: 0,
  })

  if (isPending) return <ProductDetailsSkeleton />
  if (isError) return <div className="p-8"><ErrorState error={error} onRetry={refetch} /></div>

  const imageUrl = data.thumbnail || (data.images && data.images[0])

  return (
    <div className="p-4 max-w-4xl mx-auto py-12">
      <Link to="/products" className="text-green-600 font-bold hover:underline mb-6 inline-block">← Back to products</Link>
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-10 flex flex-col md:flex-row gap-10">
        <div className="md:w-1/2 bg-gray-50 rounded-xl p-6 flex items-center justify-center">
          <img src={imageUrl} alt={data.title} className="max-h-96 object-contain w-full" />
        </div>
        <div className="md:w-1/2 flex flex-col justify-center">
          <p className="text-sm uppercase tracking-wider text-green-600 font-bold mb-2">{data.category}</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">{data.title}</h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-extrabold text-gray-900">${data.price}</span>
            <span className="text-sm text-yellow-600 bg-yellow-50 px-3 py-1 rounded-md font-bold">⭐ {data.rating}</span>
          </div>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">{data.description}</p>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg transition w-full">Add to Cart</button>
        </div>
      </div>

      {/* 3. Dependent Query UI */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-4">More from {data.category}</h2>
        {isRelatedPending ? (
          <div className="animate-pulse flex gap-4"><div className="h-32 w-1/4 bg-gray-200 rounded"></div><div className="h-32 w-1/4 bg-gray-200 rounded"></div></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts?.products?.map(p => (
               <Link key={p.id} to={`/products/${p.id}`} className="bg-white p-2 rounded shadow-sm hover:shadow-md border">
                 <img src={p.thumbnail} alt={p.title} className="h-24 w-full object-contain mb-2" />
                 <p className="text-sm font-bold truncate">{p.title}</p>
               </Link>
            ))}
          </div>
        )}
      </div>

      <ErrorBoundary fallbackRender={({ error, resetErrorBoundary }) => (
        <div className="mt-12 border-t pt-8"><ErrorState error={error} onRetry={resetErrorBoundary} title="This section couldn't be displayed" /></div>
      )}>
        <ReviewsWidget />
      </ErrorBoundary>
    </div>
  )
}

/* ============================================================
   CATEGORIES PAGE (Unchanged from Day 2)
   ============================================================ */
function PageCategories() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useUrlParam("category", "")
  const { status, data, error } = useFetchCategories()

  const normalizedQuery = query.trim().toLowerCase()
  const filteredCategories = Array.isArray(data) ? data.filter((c) => c.toLowerCase().includes(normalizedQuery)) : []

  return (
    <div className="p-4 max-w-6xl mx-auto py-12">
      <h1 className="text-3xl font-extrabold mb-6">Browse Categories</h1>
      <input type="search" className="border border-gray-300 rounded-xl p-3 w-full mb-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Search categories..." value={query} onChange={(e) => setQuery(e.target.value)} />
      
      {status === "loading" && <ProductGridSkeleton count={4} />}
      {status === "error" && <ErrorState error={error} onRetry={() => window.location.reload()} />}
      
      {status === "success" && (
        <>
          {filteredCategories.length === 0 ? (
            <EmptyState 
              title={`No categories match "${query}"`} 
              description="Try a different spelling or clear the search." 
              action={<button onClick={() => setQuery("")} className="bg-green-600 text-white px-6 py-2 rounded-lg">Clear Search</button>}
            />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filteredCategories.map((category) => (
                <Link key={category} to={`/products?category=${encodeURIComponent(category)}`} onClick={() => setSelected(category)} className={"block p-6 text-center rounded-xl shadow-sm border transition-all duration-200 font-bold " + (selected === category ? "bg-green-600 text-white border-green-700 shadow-md transform scale-105" : "bg-white text-gray-800 border-gray-200 hover:border-green-500 hover:text-green-600")}>
                  {category}
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

/* ============================================================
   APP — routes + Global Error Boundary
   ============================================================ */
export default function App() {
  return (
    <>
      <nav className="p-4 text-xl font-bold flex gap-6 bg-white shadow-sm sticky top-0 z-50">
        <Link to="/" className="hover:text-green-600 transition">Home</Link>
        <Link to="/products" className="hover:text-green-600 transition">Products</Link>
        <Link to="/categories" className="hover:text-green-600 transition">Categories</Link>
      </nav>
      
      <ErrorBoundary
        fallbackRender={({ error, resetErrorBoundary }) => (
          <div className="min-h-[50vh] flex items-center justify-center p-4">
            <ErrorState error={error} onRetry={resetErrorBoundary} title="The app crashed" />
          </div>
        )}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<PageProducts />} />
          <Route path="/products/:id" element={<PageDetails />} />
          <Route path="/categories" element={<PageCategories />} />
        </Routes>
      </ErrorBoundary>
    </>
  )
}