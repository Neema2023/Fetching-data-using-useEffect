<<<<<<< HEAD:src/pages/PageDetails.jsx
import { useParams, Link } from "react-router-dom"
import { useProduct } from "../hooks/useProduct"
import LoadingPage from "./LoadingPage"

export default function PageDetails() {
  const { id } = useParams()
  const { status, data, error } = useProduct(id)

  if (status === "loading") return <LoadingPage title="Loading product..." />
  if (status === "error") return <p>Error: {error.message}</p>

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <Link to="/products" className="text-green-600 hover:underline">
        ← Back to products
      </Link>
      <h1 className="text-2xl font-bold mt-4">{data.title}</h1>
      <img
        src={data.thumbnail || data.images?.[0]}
        alt={data.title}
        className="w-full max-h-96 object-contain my-4"
      />
      <p>{data.description}</p>
      <p className="mt-2 font-bold text-green-600">${data.price}</p>
      <p className="text-gray-500">Category: {data.category}</p>
=======
export default function PageDetails({product}) {
    
    const data = product || {};
    console.log(data);

  return (
    <div className="p-4">
        <section className="max-w-4xl mx-auto min-h-screen">
          <div className="p-4 flex flex-col gap-2">
            <h1 className="flex justify-center text-2xl font-bold">{data.title}</h1>
            {data.images && data.images.length > 0 && (
              <div className="flex justify-center">
                <img
                  src={data.images[0]}
                  alt={data.title}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            )}
            <p className="text-bold text-center text-gray-500">{data.description}</p>
            <div className="flex justify-between items-center mt-2">
                <p className="font-semibold border-2 border-gray-50 p-2 rounded-md">{data.category}</p>
            <p className="text-lg font-semibold">
              <span>Price: ${data.price}</span>
              <span className="text-green-500 font-bold ml-2">
                {data.discountPercentage}% off
              </span>
            </p>
            </div>
            <div className="flex justify-between items-center mt-2">
                <p className="text-gray-500">Rating: {data.rating}</p>
            <p className="text-gray-500">{data.stock} in stock</p>
            {data.tags && (
              <div className="mt-2 flex gap-4">
                <h3 className="font-semibold">Tags:</h3>
                <ul className="flex gap-5 ">
                  {product.tags.map((tag, index) => (
                    <li key={index} className="bg-gray-200 px-2 py-1 rounded">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            </div>
            <button to="/" onClick={() => window.history.back()} className="bg-green-500 font-bold text-white px-4 py-2 rounded mt-4 hover:bg-green-600 cursor-pointer">
                Return to Products
            </button>
          </div>
        </section>
>>>>>>> c3b9884d7fbe1aa56917c0f001c464b4ff478757:src/components/PageDetails.jsx
    </div>
  )
}