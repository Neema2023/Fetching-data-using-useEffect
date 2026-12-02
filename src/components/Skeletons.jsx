export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 flex flex-col h-full" aria-hidden="true">
      <div className="bg-gray-200 h-56 w-full" />
      <div className="p-5 space-y-3 flex-1 flex flex-col">
        <div className="h-3 w-1/3 bg-gray-200 rounded" />
        <div className="h-5 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-5/6 bg-gray-200 rounded" />
        <div className="h-10 w-full bg-gray-200 rounded-lg mt-auto" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div 
      role="status" 
      aria-label="Loading products" 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8"
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
      <span className="sr-only">Loading products…</span>
    </div>
  )
}

export function ProductDetailsSkeleton() {
  return (
    <div className="animate-pulse max-w-4xl mx-auto py-12 px-4 flex flex-col md:flex-row gap-10" aria-hidden="true">
      <div className="md:w-1/2 bg-gray-200 h-96 rounded-xl" />
      <div className="md:w-1/2 space-y-4 py-4">
        <div className="h-4 w-1/4 bg-gray-200 rounded" />
        <div className="h-10 w-3/4 bg-gray-200 rounded" />
        <div className="h-8 w-1/3 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded mt-6" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-12 w-full bg-gray-200 rounded-xl mt-8" />
      </div>
    </div>
  )
}