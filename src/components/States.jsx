export function ErrorState({ error, onRetry, title = "Something went wrong" }) {
  const message = error?.message || "We couldn't load this data because of a network or server issue."
  
  return (
    <div role="alert" className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center my-12 shadow-sm">
      <p className="text-4xl" aria-hidden="true">⚠️</p>
      <h2 className="mt-3 text-xl font-bold text-red-900">{title}</h2>
      <p className="mt-2 text-red-800">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-6 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition">
          Try again
        </button>
      )}
    </div>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="text-5xl" aria-hidden="true">📭</p>
      <h2 className="mt-4 text-2xl font-bold text-gray-900">{title}</h2>
      {description && <p className="mt-2 text-gray-600">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}