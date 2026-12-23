import { PRODUCTS } from "../lib/brand";
import ProductRow from "./ProductRow";
import Reveal from "./Reveal";

const available = PRODUCTS.filter((product) => product.status === "live");
const unreleased = PRODUCTS.filter((product) => product.status !== "live");

/**
 * The catalogue, in two parts that cannot be mistaken for each other: what
 * can be opened today, as full rows with a way in, and what is still being
 * built, as a quieter set of notes with no links at all. The numbering runs
 * straight through both, because it is still one list.
 */
export default function ProductGrid() {
  return (
    <section className="section" id="products">
      <div className="shell">
        <Reveal>
          <div className="section__head section__head--split">
            <span className="eyebrow">
              <span className="dot" />
              Products
            </span>
            <div className="section__intro">
              <h2 className="section__title">Choose your tool.</h2>
              <p className="section__lead">
                Open Ledger in your browser or download Akuru for Windows. Each works on its own.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="product-group">
          <Reveal>
            <p className="product-group__label" id="products-available">
              Available now
            </p>
          </Reveal>
          <ol className="products" aria-labelledby="products-available">
            {available.map((product, index) => (
              <ProductRow key={product.id} product={product} index={index} delay={index * 0.08} />
            ))}
          </ol>
        </div>

        <div className="product-group">
          <Reveal>
            <p className="product-group__label" id="products-unreleased">
              Not yet released
            </p>
          </Reveal>
          <ol
            className="products products--notes"
            aria-labelledby="products-unreleased"
            start={available.length + 1}
          >
            {unreleased.map((product, index) => (
              <ProductRow
                key={product.id}
                product={product}
                index={available.length + index}
                delay={index * 0.08}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
