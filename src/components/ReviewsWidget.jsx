import { useState } from "react"

export default function ReviewsWidget() {
  const [boom, setBoom] = useState(false)

  if (boom) {
    throw new Error("Boom! This widget crashed during render.")
  }

  return (
    <div className="mt-12 border-t pt-8">
      <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
      <p className="text-gray-600 mb-4">Great product, highly recommend!</p>
      <label className="flex items-center gap-2 text-sm text-red-600 font-bold cursor-pointer bg-red-50 p-3 rounded-lg border border-red-200 w-fit">
        <input type="checkbox" checked={boom} onChange={(e) => setBoom(e.target.checked)} />
        Tick this to crash the Reviews widget
      </label>
    </div>
  )
}