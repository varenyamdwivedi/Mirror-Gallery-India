import Image from "next/image";
import Container from "../ui/Container";

export default function Craftsmanship() {
  return (
    <section className="py-28">

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          <div>

            <p className="uppercase tracking-[0.35em] text-[#B8894D]">
              OUR PROCESS
            </p>

            <h2
              className="mt-4 text-6xl"
              style={{
                fontFamily: "var(--font-heading)",
              }}
            >
              Crafted With Passion
            </h2>

            <div className="mt-12 space-y-8">

              <div>01 — Premium Materials</div>
              <div>02 — Precision Crafting</div>
              <div>03 — Quality Inspection</div>
              <div>04 — Finishing & Packing</div>
              <div>05 — Global Delivery</div>

            </div>

          </div>

          <Image
            src="/images/craftsmanship/artisan.jpg"
            alt="Craftsmanship"
            width={700}
            height={850}
            className="rounded-3xl"
          />

        </div>

      </Container>

    </section>
  );
}
