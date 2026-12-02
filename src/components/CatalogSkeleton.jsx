import CatalogNav from "./CatalogNav";

export default function CatalogSkeleton({ layout, title }) {
  const isProducts = layout === "products";
  const isDetails = layout === "details";

  return (
    <div className={isDetails ? "mx-auto w-full max-w-4xl p-4" : "w-full max-w-6xl px-4 py-8"}>
      <p role="status" className="sr-only">{title || "Loading..."}</p>
      
      {isProducts && <CatalogNav />}

      {/* DETAILS SKELETON */}
      {isDetails && (
        <div className="animate-pulse flex flex-col md:flex-row gap-10 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-8">
          <div className="md:w-1/2 bg-gray-200 h-96 rounded-xl"></div>
          <div className="md:w-1/2 flex flex-col gap-4 py-4">
            <div className="bg-gray-200 h-4 w-1/4 rounded"></div>
            <div className="bg-gray-200 h-10 w-3/4 rounded"></div>
            <div className="bg-gray-200 h-8 w-1/3 rounded mb-4"></div>
            <div className="bg-gray-200 h-4 w-full rounded"></div>
            <div className="bg-gray-200 h-4 w-full rounded"></div>
            <div className="bg-gray-200 h-4 w-5/6 rounded"></div>
            <div className="bg-gray-200 h-14 w-full rounded-xl mt-auto"></div>
          </div>
        </div>
      )}

      {/* PRODUCTS OR CATEGORIES SKELETON */}
      {!isDetails && (
        <div aria-hidden="true" className={isProducts
          ? "mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse"
          : "mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse"
        }>
          {Array.from({ length: isProducts ? 8 : 12 }, (_, index) => (
            <div key={index} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm h-full flex flex-col">
              {isProducts ? (
                <>
                  <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                  <div className="bg-gray-200 h-3 w-1/3 rounded mb-2"></div>
                  <div className="bg-gray-200 h-5 w-3/4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-3 w-full rounded mb-4"></div>
                  <div className="bg-gray-200 h-10 w-full rounded mt-auto"></div>
                </>
              ) : (
                <div className="bg-gray-200 h-12 w-full rounded-lg"></div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

