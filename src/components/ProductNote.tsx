import type { Product } from "../lib/brand";

/** The non-interactive portion of a row. For unreleased products this is the whole row. */
export default function ProductNote({ product, index }: { product: Product; index: number }) {
  return (
    <>
      <div className="product__meta">
        <span className="product__index">{String(index + 1).padStart(2, "0")}</span>
        <span className={`product__status product__status--${product.status}`}>
          {product.statusLabel}
        </span>
      </div>

      <div className="product__head">
        <h3 className="product__name">{product.name}</h3>
        <p className="product__tagline">{product.tagline}</p>
      </div>

      <p className="product__text">{product.body}</p>

      <ul className="product__facets">
        {product.chips.map((chip) => (
          <li key={chip}>{chip}</li>
        ))}
      </ul>
    </>
  );
}
