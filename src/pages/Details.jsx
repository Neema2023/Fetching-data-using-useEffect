import { useParams } from "react-router-dom";
import ProductQuerryId from "../hooks/ProductQuerryId";


export default function Details() {
    const { id } = useParams();
    return (
        <>
        <ProductQuerryId id={id} />
        </>
    )
}