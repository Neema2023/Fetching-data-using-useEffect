import { useEffect, useState } from "react"

function getSearchParam(name, fallback) {
    const params = new URLSearchParams(window.location.search)
    const value = params.get(name)
    if (value === null) return fallback
    return value
}

export function useUrlParam(name, fallback, parse) {
    const parser = parse || ((v) => v)
    const [value, setValue] = useState(() => parser(getSearchParam(name, fallback)))

    useEffect(() => {
        const url = new URL(window.location.href)
        url.searchParams.set(name, value)
        window.history.replaceState(null, "", url)
    }, [name, value])

    return [value, setValue]
}