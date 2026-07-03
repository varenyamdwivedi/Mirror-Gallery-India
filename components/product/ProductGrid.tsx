import Container from "../ui/Container";
import ProductCard from "./ProductCard";
import { featuredProducts } from "@/data/products";

export default function ProductGrid() {
  return (
    <section className="py-28">

      <Container>

        <div className="mb-16">

          <p className="uppercase tracking-[0.3em] text-[#B8894D]">
            Featured
          </p>

          <h2
            className="mt-3 text-6xl"
            style={{
              fontFamily: "var(--font-heading)",
            }}
          >
            Featured Products
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}