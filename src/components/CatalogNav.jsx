import { NavLink } from "react-router-dom";

export default function CatalogNav() {
  return (
    <nav aria-label="Catalog" className="text-2xl font-bold items-center">
      <NavLink to="/" className="hover:text-green-500">
        Products
      </NavLink>
      <span className="mx-2">|</span>
      <NavLink to="/categories" className="hover:text-green-500">
        Categories
      </NavLink>
      <span className="mx-2">|</span>
      <NavLink to="/addproduct" className="hover:text-green-500">
       Add Product
       </NavLink>
    </nav>
  );
}
