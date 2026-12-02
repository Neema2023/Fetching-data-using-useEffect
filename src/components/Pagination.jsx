function getPageNumbers(current, total) {
  const pages = new Set([1, total, current - 1, current, current + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const result = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("…")
    result.push(p)
  })
  return result
}

export default function Pagination({ page, totalPages, onPageChange, disabled }) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-1">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1 || disabled}
        className="px-3 py-2 rounded-lg border border-gray-300 font-bold disabled:opacity-40 hover:bg-gray-50"
        aria-label="Previous page"
      >
        ‹
      </button>
      {getPageNumbers(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-2 text-gray-400">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            disabled={disabled}
            aria-current={p === page ? "page" : undefined}
            className={`px-4 py-2 rounded-lg border font-bold transition ${
              p === page
                ? "bg-green-600 text-white border-green-700"
                : "border-gray-300 hover:bg-gray-50"
            }`}
          >
            {p}
          </button>
        )
      )}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages || disabled}
        className="px-3 py-2 rounded-lg border border-gray-300 font-bold disabled:opacity-40 hover:bg-gray-50"
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  )
}