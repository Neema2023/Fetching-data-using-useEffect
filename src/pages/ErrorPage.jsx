export default function ErrorPage({error, refresh}) {
    return (
        <section className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-2xl font-bold mb-4">Oops! Something went wrong.</h1>
            <p className="mb-4">{error.message}</p>
            <button
                onClick={refresh}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
                Retry
            </button>
        </section>
    )
}