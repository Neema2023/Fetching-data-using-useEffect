import { useState, useEffect, useRef } from "react"
import { Link, Route, Routes, useParams } from "react-router-dom"
import axios from "axios"
import { ErrorBoundary } from "react-error-boundary"
import { useQueryClient } from "@tanstack/react-query"
import { useFetchCategories } from "./hooks/useFetchCategories"
import { useUrlParam } from "./hooks/useUrlState"
import { useProductsQuery, useProductQuery, useCreateProductQuery, useInfiniteProductsQuery } from "./hooks/useProductsQuery"
import { useInView } from "./hooks/useInView"
import { fetchCategories, fetchProducts, deleteProduct } from "./api/product"
import { ProductGridSkeleton, ProductDetailsSkeleton } from "./components/Skeletons"
import { ErrorState, EmptyState } from "./components/States"
import ReviewsWidget from "./components/ReviewsWidget"
import Pagination from "./components/Pagination"

/* ============================================================
   HOME PAGE (Unchanged)
   ============================================================ */
function HomePage() {
  const [state, setState] = useState({ status: "loading", categories: [], products: [], error: null })

  useEffect(() => {
    const controller = new AbortController()
    Promise.all([fetchCategories({ signal: controller.signal }), fetchProducts({ limit: 8, signal: controller.signal })])
      .then((results) => setState({ status: "success", categories: results[0], products: results[1].products, error: null }))
      .catch((error) => { if (axios.isCancel(error)) return; setState((s) => ({ ...s, status: "error", error })) })
    return () => controller.abort()
  }, [])

  if (state.status === "loading") return <div className="max-w-6xl mx-auto px-4 py-16"><ProductGridSkeleton count={8} /></div>
  if (state.status === "error") return <div className="p-8"><ErrorState error={state.error} onRetry={() => window.location.reload()} /></div>

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-green-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-3/5 text-center md:text-left">
            <span className="inline-block bg-green-500 text-green-50 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">Welcome to Mini Shop</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">Discover your next <br className="hidden md:block" /> favorite thing.</h1>
            <p className="text-lg text-green-100 mb-8 max-w-lg mx-auto md:mx-0">Browse curated products across {state.categories.length} categories.</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link to="/products" className="bg-white text-green-700 font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition">Shop all products</Link>
              <Link to="/browse/numbered" className="bg-green-700 border border-green-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-800 transition">Browse (3 ways)</Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center hidden md:flex"><div className="text-[150px] leading-none drop-shadow-2xl">🛍️</div></div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 relative -mt-8 z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Popular categories</h2>
          <div className="flex flex-wrap gap-2">
            {state.categories.slice(0, 12).map((c) => (
              <Link key={c} to={`/products?category=${encodeURIComponent(c)}`} className="bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-50 transition">{c}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Featured products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {state.products.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col">
              <img src={p.thumbnail} alt={p.title} className="h-48 object-contain mb-2" />
              <Link to={`/products/${p.id}`} className="font-bold hover:text-green-600">{p.title}</Link>
              <span className="text-xl font-extrabold mt-auto">${p.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ============================================================
   PAGE PRODUCTS (Day 3)
   ============================================================ */
function PageProducts() {
  const [category] = useUrlParam("category", "")
  const [page, setPage] = useUrlParam("page", 1, Number)
  const limit = 12
  const skip = (page - 1) * limit
  const { data, isPending, isError, error, isFetching, refetch } = useProductsQuery({ category: category || undefined, limit, skip })
  const createMutation = useCreateProductQuery()
  const [products, setProducts] = useState(null)
  const [form, setForm] = useState({ title: "", price: "" })
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (data) setProducts(data.products) }, [data])

  function handleAdd(e) {
    e.preventDefault()
    setSaving(true)
    createMutation.mutate({ title: form.title, price: Number(form.price) }, {
      onSuccess: () => { setForm({ title: "", price: "" }); setSaving(false) },
      onError: (err) => { alert(err.message); setSaving(false) }
    })
  }

  async function handleDelete(id) {
    const previous = products
    setProducts((prev) => (prev || []).filter((p) => p.id !== id))
    try { await deleteProduct(id) } catch { setProducts(previous); alert("Couldn't delete") }
  }

  if (isPending) return <div className="p-4 max-w-6xl mx-auto mt-8"><ProductGridSkeleton /></div>
  if (isError) return <div className="p-4"><ErrorState error={error} onRetry={refetch} /></div>

  return (
    <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
      <section className={`w-full max-w-6xl mt-8 transition-opacity duration-300 ${isFetching ? 'opacity-50' : 'opacity-100'}`}>
        <div className="bg-white p-6 rounded-2xl shadow-sm border mb-8">
          <h2 className="text-xl font-bold mb-4">Add a New Product</h2>
          <form onSubmit={handleAdd} className="flex gap-3">
            <input className="border p-3 rounded-lg flex-1" placeholder="Product title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <input className="border p-3 rounded-lg w-32" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <button className="bg-green-600 text-white font-bold px-6 py-3 rounded-lg disabled:opacity-50" disabled={saving || createMutation.isPending}>
              {saving ? "Saving..." : "Add product"}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(products || []).map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border p-5 flex flex-col">
              <img src={product.thumbnail} alt={product.title} className="h-48 object-contain mb-2" />
              <Link to={`/products/${product.id}`} className="font-bold hover:text-green-600 line-clamp-2">{product.title}</Link>
              <span className="text-xl font-extrabold mt-2">${product.price}</span>
              <div className="flex gap-2 mt-4">
                <Link to={`/products/${product.id}`} className="flex-1 text-center bg-gray-900 text-white text-sm font-bold py-2 rounded-lg">View</Link>
                <button onClick={() => handleDelete(product.id)} className="bg-red-50 text-red-600 font-bold text-sm px-4 py-2 rounded-lg">Delete</button>
              </div>
            </div>
          ))}
        </div>

        {data && (
          <div className="flex justify-center gap-2 mt-12 mb-8 items-center">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="border px-4 py-2 rounded-lg disabled:opacity-40">Prev</button>
            <span className="px-4 py-2 font-bold">Page {page}</span>
            <button onClick={() => setPage(page + 1)} disabled={skip + limit >= data.total} className="border px-4 py-2 rounded-lg disabled:opacity-40">Next</button>
          </div>
        )}
      </section>
    </div>
  )
}

/* ============================================================
   PAGE DETAILS (Day 3)
   ============================================================ */
function PageDetails() {
  const { id } = useParams()
  const { data, isPending, isError, error, refetch } = useProductQuery(id)
  const { data: relatedProducts, isPending: isRelatedPending } = useProductsQuery({ category: data?.category, limit: 4, skip: 0 })

  if (isPending) return <ProductDetailsSkeleton />
  if (isError) return <div className="p-8"><ErrorState error={error} onRetry={refetch} /></div>

  return (
    <div className="p-4 max-w-4xl mx-auto py-12">
      <Link to="/products" className="text-green-600 font-bold hover:underline mb-6 inline-block">← Back</Link>
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 flex flex-col md:flex-row gap-10">
        <div className="md:w-1/2 bg-gray-50 rounded-xl p-6 flex items-center justify-center">
          <img src={data.thumbnail} alt={data.title} className="max-h-96 object-contain w-full" />
        </div>
        <div className="md:w-1/2 flex flex-col justify-center">
          <p className="text-sm uppercase text-green-600 font-bold mb-2">{data.category}</p>
          <h1 className="text-3xl font-extrabold mb-4">{data.title}</h1>
          <span className="text-3xl font-extrabold mb-6">${data.price}</span>
          <p className="text-gray-600 mb-8">{data.description}</p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-4">More from {data.category}</h2>
        {isRelatedPending ? (
          <div className="animate-pulse flex gap-4"><div className="h-32 w-1/4 bg-gray-200 rounded"></div><div className="h-32 w-1/4 bg-gray-200 rounded"></div></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts?.products?.map(p => (
               <Link key={p.id} to={`/products/${p.id}`} className="bg-white p-2 rounded shadow-sm border">
                 <img src={p.thumbnail} alt={p.title} className="h-24 w-full object-contain mb-2" />
                 <p className="text-sm font-bold truncate">{p.title}</p>
               </Link>
            ))}
          </div>
        )}
      </div>

      <ErrorBoundary fallbackRender={({ error, resetErrorBoundary }) => (
        <div className="mt-12"><ErrorState error={error} onRetry={resetErrorBoundary} /></div>
      )}>
        <ReviewsWidget />
      </ErrorBoundary>
    </div>
  )
}

/* ============================================================
   PAGE CATEGORIES (Unchanged)
   ============================================================ */
function PageCategories() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useUrlParam("category", "")
  const { status, data, error } = useFetchCategories()
  const filteredCategories = Array.isArray(data) ? data.filter((c) => c.toLowerCase().includes(query.trim().toLowerCase())) : []

  return (
    <div className="p-4 max-w-6xl mx-auto py-12">
      <h1 className="text-3xl font-extrabold mb-6">Browse Categories</h1>
      <input type="search" className="border rounded-xl p-3 w-full mb-8" placeholder="Search categories..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {status === "loading" && <ProductGridSkeleton count={4} />}
      {status === "error" && <ErrorState error={error} onRetry={() => window.location.reload()} />}
      {status === "success" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredCategories.map((category) => (
            <Link key={category} to={`/products?category=${encodeURIComponent(category)}`} onClick={() => setSelected(category)} className={`block p-6 text-center rounded-xl border font-bold ${selected === category ? "bg-green-600 text-white" : "bg-white hover:border-green-500"}`}>
              {category}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

/* ============================================================
   DAY 4: THREE BROWSE MODES
   ============================================================ */
function BrowseTabs({ active }) {
  const tabs = [
    { id: "numbered", label: "Numbered Pagination", to: "/browse/numbered" },
    { id: "load-more", label: "Load More", to: "/browse/load-more" },
    { id: "infinite", label: "Infinite Scroll", to: "/browse/infinite" },
  ]
  return (
    <div className="flex flex-wrap gap-2 mb-8 border-b pb-4">
      {tabs.map(t => (
        <Link key={t.id} to={t.to} className={`px-4 py-2 rounded-lg font-bold transition ${active === t.id ? "bg-green-600 text-white" : "bg-white border hover:bg-gray-50"}`}>
          {t.label}
        </Link>
      ))}
    </div>
  )
}

// 1. NUMBERED PAGINATION
function BrowseNumbered() {
  const queryClient = useQueryClient()
  const [page, setPage] = useUrlParam("page", 1, Number)
  const limit = 12
  const skip = (page - 1) * limit
  const { data, isPending, isError, error, isPlaceholderData, isFetching } = useProductsQuery({ limit, skip })

  useEffect(() => {
    if (data && skip + limit < data.total) {
      queryClient.prefetchQuery({
        queryKey: ["products", "list", { category: undefined, limit, skip: page * limit }],
        queryFn: () => fetchProducts({ limit, skip: page * limit }),
      })
    }
  }, [page, data, queryClient, limit, skip])

  const listTopRef = useRef(null)
  function handlePageChange(newPage) {
    setPage(newPage)
    listTopRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  if (isPending) return <div className="max-w-6xl mx-auto p-4"><ProductGridSkeleton /></div>
  if (isError) return <div className="p-8"><ErrorState error={error} /></div>

  const totalPages = Math.ceil(data.total / limit)
  const start = skip + 1
  const end = Math.min(skip + limit, data.total)

  return (
    <div className="max-w-6xl mx-auto p-4 py-12">
      <BrowseTabs active="numbered" />
      <div ref={listTopRef} className="mb-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold">All Products</h1>
        <p className="text-gray-600 font-medium">Showing {start}–{end} of {data.total} products</p>
      </div>

      <div className={`transition-opacity duration-300 ${isPlaceholderData ? "opacity-60" : "opacity-100"}`} aria-busy={isFetching}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm border p-5 flex flex-col">
              <img src={p.thumbnail} alt={p.title} className="h-48 object-contain mb-2" />
              <Link to={`/products/${p.id}`} className="font-bold hover:text-green-600">{p.title}</Link>
              <span className="text-xl font-extrabold mt-auto">${p.price}</span>
            </div>
          ))}
        </div>
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} disabled={isPlaceholderData} />
    </div>
  )
}

// 2. LOAD MORE
function BrowseLoadMore() {
  const { data, isPending, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteProductsQuery({ limit: 12 })

  if (isPending) return <div className="max-w-6xl mx-auto p-4"><ProductGridSkeleton /></div>
  if (isError) return <div className="p-8"><ErrorState error={error} /></div>

  const products = data.pages.flatMap(page => page.products)
  const total = data.pages[0]?.total || 0

  return (
    <div className="max-w-6xl mx-auto p-4 py-12">
      <BrowseTabs active="load-more" />
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold">All Products</h1>
        <p className="text-gray-600 font-medium">Loaded {products.length} of {total}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-2xl shadow-sm border p-5 flex flex-col">
            <img src={p.thumbnail} alt={p.title} className="h-48 object-contain mb-2" />
            <Link to={`/products/${p.id}`} className="font-bold hover:text-green-600">{p.title}</Link>
            <span className="text-xl font-extrabold mt-auto">${p.price}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        {hasNextPage ? (
          <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-lg disabled:opacity-50">
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        ) : (
          <p className="text-gray-500">You've seen all {products.length} products.</p>
        )}
      </div>
    </div>
  )
}

// 3. INFINITE SCROLL
function BrowseInfinite() {
  const { data, isPending, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteProductsQuery({ limit: 12 })
  const [sentinelRef, inView] = useInView({ rootMargin: "400px" })

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage()
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  if (isPending) return <div className="max-w-6xl mx-auto p-4"><ProductGridSkeleton /></div>
  if (isError) return <div className="p-8"><ErrorState error={error} /></div>

  const products = data.pages.flatMap(page => page.products)
  const total = data.pages[0]?.total || 0

  return (
    <div className="max-w-6xl mx-auto p-4 py-12">
      <BrowseTabs active="infinite" />
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold">All Products</h1>
        <p className="text-gray-600 font-medium">Loaded {products.length} of {total}</p>
      </div>

      <p aria-live="polite" className="sr-only">{products.length} products loaded.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-2xl shadow-sm border p-5 flex flex-col">
            <img src={p.thumbnail} alt={p.title} className="h-48 object-contain mb-2" />
            <Link to={`/products/${p.id}`} className="font-bold hover:text-green-600">{p.title}</Link>
            <span className="text-xl font-extrabold mt-auto">${p.price}</span>
          </div>
        ))}
      </div>

      <div ref={sentinelRef} aria-hidden="true" className="h-4" />
      {isFetchingNextPage && <p className="text-center mt-4 text-gray-500">Loading more...</p>}
      {!hasNextPage && <p className="text-center mt-4 text-gray-500">That's everything!</p>}

      {hasNextPage && (
        <div className="mt-8 text-center">
          <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="bg-green-600 text-white font-bold px-8 py-3 rounded-lg disabled:opacity-50">
            {isFetchingNextPage ? "Loading..." : "Load more (fallback)"}
          </button>
        </div>
      )}
    </div>
  )
}

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  return (
    <>
      <nav className="p-4 text-xl font-bold flex gap-6 bg-white shadow-sm sticky top-0 z-50">
        <Link to="/" className="hover:text-green-600">Home</Link>
        <Link to="/products" className="hover:text-green-600">Products</Link>
        <Link to="/categories" className="hover:text-green-600">Categories</Link>
        <Link to="/browse/numbered" className="hover:text-green-600">Browse</Link>
      </nav>
      <ErrorBoundary fallbackRender={({ error, resetErrorBoundary }) => (
        <div className="min-h-[50vh] flex items-center justify-center"><ErrorState error={error} onRetry={resetErrorBoundary} /></div>
      )}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<PageProducts />} />
          <Route path="/products/:id" element={<PageDetails />} />
          <Route path="/categories" element={<PageCategories />} />
          <Route path="/browse/numbered" element={<BrowseNumbered />} />
          <Route path="/browse/load-more" element={<BrowseLoadMore />} />
          <Route path="/browse/infinite" element={<BrowseInfinite />} />
        </Routes>
      </ErrorBoundary>
    </>
  )
}