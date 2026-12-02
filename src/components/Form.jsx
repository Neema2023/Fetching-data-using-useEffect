import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createProduct } from "../api/product"
import { useState } from "react"

  
  
export default function Form() {

    const [ErrorMessage, setgetErrorMessage] = useState("")
     const queryClient = useQueryClient()
     
      const mutation = useMutation({
        mutationFn: (newProduct) => createProduct(newProduct),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["products"] })   // refetch every products query
        },
      })


  function handleSubmit(e) {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget))
    mutation.mutate({ ...values, price: Number(values.price) })
  }

    return (
    <>
    <form onSubmit={handleSubmit} className="space-y-3 backdrop:blur-sm bg-white/30 p-4 rounded-md shadow-md gap-4">
      <input label="Title" className="border space-y-4" name="title" required />
      <input label="Price (RWF)" className="border space-y-4" name="price" type="number" required />
      <button type="submit" loading={mutation.isPending}>Add product</button>
      {mutation.isError && <p role="alert" className="text-red-600">{setgetErrorMessage(mutation.error)}</p>}
      {mutation.isSuccess && <p role="status" className="text-green-700">Added “{mutation.data.title}”</p>}
    </form>
    </>
    )
}