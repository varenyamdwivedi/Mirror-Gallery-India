import Container from "../ui/Container";
import CollectionCard from "./CollectionCard";
import { collections } from "../../data/collections";

export default function CollectionSection() {
  return (
    <section className="py-28">

      <Container>

        <div className="mb-16 flex items-end justify-between">

          <div>

            <p className="uppercase tracking-[0.3em] text-[#B8894D]">
              Collections
            </p>

            <h2
              className="mt-3 text-6xl"
              style={{
                fontFamily: "var(--font-heading)",
              }}
            >
              Shop by Collection
            </h2>

          </div>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {collections.map((item) => (
            <CollectionCard
              key={item.id}
              {...item}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}