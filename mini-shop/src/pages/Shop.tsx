import { Link } from "react-router"
import type { Product } from "../types/types";

type Props = {
    items: Product[];
}

function Shop({items}: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {items.map((product) => (
        <Link to={`products/${product.id}`} key={product.id} className="border border-gray-200 p-4">
          <span className="text-2xl">{product.emoji}</span>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>${product.price}</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Add to Cart
          </button>
        </Link>
      ))}
    </div>
  )
}

export default Shop
