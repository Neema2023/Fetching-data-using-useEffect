<<<<<<< HEAD
import { useState } from "react"
import { useFetchCategories } from "../hooks/useFetchCategories"
import { useUrlParam } from "../hooks/useUrlState"
import { Link } from "react-router-dom"
import LoadingPage from "./LoadingPage"

export default function PageCategories() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useUrlParam("category", "")
  const { status, data, error } = useFetchCategories()

  const normalizedQuery = query.trim().toLowerCase()
  const filteredCategories = Array.isArray(data)
    ? data.filter((c) => c.toLowerCase().includes(normalizedQuery))
    : []

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <input
        type="search"
        className="border border-gray-300 rounded-md p-2 w-full mb-4"
        placeholder="Search categories..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {status === "loading" && <LoadingPage title="Loading categories..." />}
      {status === "error" && <p>Error: {error?.message}</p>}

      {status === "success" && (
        <>
          {filteredCategories.length === 0 && (
            <p className="text-gray-500">No categories match "{query}".</p>
          )}
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {filteredCategories.map((category) => (
              <li key={category}>
                <Link
                  to={`/products?category=${encodeURIComponent(category)}`}
                  onClick={() => setSelected(category)}
                  className={`block p-4 rounded-md shadow-md ${
                    selected === category ? "bg-green-200" : "bg-gray-100"
                  } hover:bg-green-100`}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
=======
import { useState } from "react";
// import CatalogNav from "../components/CatalogNav";
import { useFetchCategories } from "../hooks/userFetchCategories";
import LoadingPage from "./LoadingPage";

function displayName(slug) {
  return slug.replaceAll("-", " ").replace(/\b(mens|womens)\b/g, (word) =>
    word === "mens" ? "men’s" : "women’s"
  );
}

export default function PageCategories() {
  const [query, setQuery] = useState("");
  const { status, data, error } = useFetchCategories();
  const search = query.trim().toLowerCase().replace(/[-'’]/g, " ").replace(/\s+/g, "");
  const categories = (Array.isArray(data) ? data : [])
    .map(displayName)
    .filter((name) => name.toLowerCase().replace(/[\s’]/g, "").includes(search))
    .sort((a, b) => a.localeCompare(b));

  return (
    <main className="min-h-screen p-4">
      <section className="mx-auto w-full max-w-7xl">
        {/* <CatalogNav /> */}
        <h1 className="sr-only">Categories</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            type="search"
            aria-label="Search categories"
            placeholder="Search categories"
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 focus:outline-green-600 sm:max-w-sm"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span role="status" className="text-sm text-gray-600">
            {status === "success" && `${categories.length} ${categories.length === 1 ? "category" : "categories"}`}
          </span>
        </div>
        {status === "loading" && <LoadingPage layout="categories" title="Loading categories…" />}
        {status === "error" && <p role="alert" className="mt-4">Couldn’t load categories. {error?.message}</p>}
        {status === "success" && (categories.length ? (
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((name) => (
              <li key={name} className="rounded-md bg-gray-100 p-4 text-lg font-bold capitalize shadow-md">
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4">
            <p>{query.trim() ? "No matching categories." : "No categories available."}</p>
            {query.trim() && <button className="underline hover:text-green-500" onClick={() => setQuery("")}>Clear search</button>}
          </div>
        ))}
      </section>
    </main>
  );
}
>>>>>>> c3b9884d7fbe1aa56917c0f001c464b4ff478757
