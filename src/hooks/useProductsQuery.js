import { useQuery, useMutation, useQueryClient, useInfiniteQuery, keepPreviousData } from "@tanstack/react-query"
import { fetchProducts, fetchProduct, createProduct, fetchProductsByCategory } from "../api/product"

export const productKeys = {
    all: ["products"],
    lists: () => [...productKeys.all, "list"],
    list: (filters) => [...productKeys.lists(), filters],
    detail: (id) => [...productKeys.all, "detail", id],
    infinite: () => [...productKeys.all, "infinite"],
}

export function useProductsQuery({ category, limit, skip }) {
    return useQuery({
        queryKey: productKeys.list({ category, limit, skip }),
        queryFn: ({ signal }) => {
            if (category) return fetchProductsByCategory(category, { limit, skip, signal })
            return fetchProducts({ limit, skip, signal })
        },
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000, // 1 minute for lists
        refetchOnWindowFocus: true,
    })
}

export function useProductQuery(id) {
    return useQuery({
        queryKey: productKeys.detail(id),
        queryFn: ({ signal }) => fetchProduct(id, { signal }),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes for details
        refetchOnWindowFocus: false,
    })
}

export function useInfiniteProductsQuery({ category, limit = 12 }) {
    return useInfiniteQuery({
        queryKey: [...productKeys.infinite(), { category, limit }],
        queryFn: ({ pageParam = 0, signal }) => {
            if (category) return fetchProductsByCategory(category, { limit, skip: pageParam, signal })
            return fetchProducts({ limit, skip: pageParam, signal })
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const next = lastPage.skip + lastPage.limit
            return next < lastPage.total ? next : undefined
        },
        staleTime: 2 * 60 * 1000, // 2 minutes for infinite lists
    })
}

export function useCreateProductQuery() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: createProduct,
        onSuccess: (newProduct) => {
            // Direct cache update (instant UI)
            queryClient.setQueryData(productKeys.lists(), (oldData) => {
                    if (!oldData) return oldData
                    return {...oldData, products: [newProduct, ...oldData.products] }
                })
                // Invalidate in background
            queryClient.invalidateQueries({ queryKey: productKeys.lists() })
        },
    })
}