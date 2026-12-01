import { Link } from "react-router-dom";
import { formatPKR } from "../lib/format.js";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.slug}`} className="group block transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm focus-visible:-translate-y-0.5 focus-visible:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none">
      <div className="overflow-hidden bg-surface">
        <img
          src={product.image_url}
          alt={product.name}
          className="aspect-square w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
          loading="lazy"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent">{product.brand}</p>
          <h3 className="mt-1 font-medium leading-snug">{product.name}</h3>
        </div>
        <p
          className="whitespace-nowrap text-sm font-medium text-ink transition-colors duration-150 group-hover:text-accent group-focus:text-accent group-focus-visible:text-accent"
        >
          {formatPKR(product.price_cents)}
        </p>
      </div>
    </Link>
  );
}
