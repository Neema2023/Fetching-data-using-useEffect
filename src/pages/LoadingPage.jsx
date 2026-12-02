import CatalogSkeleton from "../components/CatalogSkeleton";

// Change to "spinner" to use the original loader on every page.
const loadingStyle = "skeleton";

export default function LoadingPage({ layout, title, children }) {
  if (loadingStyle === "skeleton") {
    return <CatalogSkeleton layout={layout} title={title} />;
  }

  return (
    <div role="status" className="flex flex-col items-center justify-center h-screen">
      <div className="border-2 border-green-500 w-16 h-16 rounded-full animate-spin flex items-start justify-center pt-1">
        <span className="w-2 h-2 rounded-full bg-green-900" />
      </div>

      <h1 className="text-2xl font-bold mb-4">{title || "Loading..."}</h1>
      <p>{children || "Please wait while we fetch the data."}</p>
    </div>
  );
}
