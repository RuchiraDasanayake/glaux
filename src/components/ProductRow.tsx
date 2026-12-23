import type { Product } from "../lib/brand";
import ArrowUpRight from "./ArrowUpRight";
import ProductNote from "./ProductNote";
import Reveal from "./Reveal";

/**
 * The parts are siblings rather than nested blocks because the row
 * re-columns as the screen widens: stacked on a phone, three columns on a
 * laptop, and on a wide display the spec moves out to the right edge so
 * the row uses the full measure its hairline draws.
 */
export default function ProductRow({
  product,
  index,
  delay = 0,
}: {
  product: Product;
  index: number;
  delay?: number;
}) {
  const live = product.status === "live";
  return (
    <Reveal
      as="li"
      className={`product product--row ${live ? "product--linked" : "product--note"}`}
      delay={delay}
    >
      <ProductNote product={product} index={index} />
      {live && (
        <div className="product__action">
          <a className="link-arrow link-arrow--lead" href={product.href}>
            {product.cta}
            {product.href.startsWith("https://") && <ArrowUpRight size={15} />}
          </a>
        </div>
      )}
    </Reveal>
  );
}
