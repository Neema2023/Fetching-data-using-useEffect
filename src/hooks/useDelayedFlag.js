import { useState, useEffect } from "react"

export function useDelayedFlag(flag, delay = 300) {
    const [show, setShow] = useState(false)

    useEffect(() => {
        if (!flag) {
            setShow(false)
            return
        }
        const id = setTimeout(() => setShow(true), delay)
        return () => clearTimeout(id)
    }, [flag, delay])

    return show
}