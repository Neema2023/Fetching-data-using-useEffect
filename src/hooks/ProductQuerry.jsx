import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";
import LoadingPage from "../pages/LoadingPage";
import ProductsPage from "../components/ProductsPage";
import { RefreshCcw } from "lucide-react";
import ErrorPage from "../pages/ErrorPage";

export const ProductQuerry = () => {
    const { data, isPending, isError, isFetching, refetch } = useQuery({
        queryKey: ['products'],
        queryFn: () => fetchProducts({limit: 12}),
        // select: (data) => data.products,
    })

    if (isPending) return <LoadingPage layout="products" title="Loading Products">
        Please wait while we are Loading the products.
    </LoadingPage>
    if (isError) return <ErrorPage error={isError} refetch={refetch} />

    return (
        <>
        {isFetching && <RefreshCcw />}
        <ProductsPage products={data} />
        </>
    )
}