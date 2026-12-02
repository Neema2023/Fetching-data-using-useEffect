// import { useMutation, useQueryClient } from "@tanstack/react-query"
// import { createProduct } from "../api/product"
 
// function AddProductForm() {
//   const queryClient = useQueryClient()
//   const [ErrorMessage, setgetErrorMessage] = useState("")
//   const mutation = useMutation({
//     mutationFn: (newProduct) => createProduct(newProduct),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["products"] })   // refetch every products query
//     },
//   })

//   return <AddProductForm mutation={mutation} />

 


// }
