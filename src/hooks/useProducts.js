import { useEffect, useState } from "react"
import { fetchProducts, fetchProductsByCategory } from "../api/product"
import axios from "axios"

export function useProducts({ category, limit, skip }) {
    const [state, setState] = useState({ status: "loading", data: null, error: null })

    useEffect(() => {
        const controller = new AbortController()
        setState((s) => ({...s, status: "loading", error: null }))

        const request = category ?
            fetchProductsByCategory(category, { limit, skip, signal: controller.signal }) :
            fetchProducts({ limit, skip, signal: controller.signal })

        request
            .then((data) => setState({ status: "success", data, error: null }))
            .catch((error) => {
                if (axios.isCancel(error)) return
                setState((s) => ({...s, status: "error", error }))
            })

        return () => controller.abort()
    }, [category, limit, skip])

    return state
}