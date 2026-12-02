import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { fetchProducts, fetchProduct, createProduct, fetchProductsByCategory } from "../api/product"

// 1. The Query Key Factory
export const productKeys = {
    all: ["products"],
    lists: () => [...productKeys.all, "list"],
    list: (filters) => [...productKeys.lists(), filters],
    detail: (id) => [...productKeys.all, "detail", id],
}

// 2. Custom Queries
export function useProductsQuery({ category, limit, skip }) {
    return useQuery({
        queryKey: productKeys.list({ category, limit, skip }),
        queryFn: ({ signal }) => {
            if (category) return fetchProductsByCategory(category, { limit, skip, signal })
            return fetchProducts({ limit, skip, signal })
        },
    })
}

export function useProductQuery(id) {
    return useQuery({
        queryKey: productKeys.detail(id),
        queryFn: ({ signal }) => fetchProduct(id, { signal }),
        enabled: !!id, // Wait until we have an ID
    })
}

// 3. Custom Mutation (This is the one Vite couldn't find)
export function useCreateProductQuery() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createProduct,
        onSuccess: (newProduct) => {
            // Manually update the cache so the UI shows it instantly
            queryClient.setQueryData(productKeys.lists(), (oldData) => {
                    if (!oldData) return oldData
                    return {
                        ...oldData,
                        products: [newProduct, ...oldData.products],
                    }
                })
                // Also invalidate to be safe
            queryClient.invalidateQueries({ queryKey: productKeys.lists() })
        },
    })
}