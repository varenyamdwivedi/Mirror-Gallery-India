import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";

export default function LuxuryCTA() {
  return (
    <section className="py-32">

      <Container>

        <div className="overflow-hidden rounded-[40px] bg-[#171310] shadow-2xl">

          <div className="grid lg:grid-cols-2">

            {/* LEFT */}

            <div className="flex flex-col justify-center px-16 py-20">

              <p className="uppercase tracking-[0.4em] text-[#C89B5A]">
                BESPOKE LUXURY
              </p>

              <h2
                className="mt-6 text-6xl leading-tight text-white"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                Create Something
                <br />
                Truly Exceptional
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-300">
                From handcrafted mirrors to custom furniture,
                leather décor and bespoke creations,
                we transform your vision into timeless luxury.
              </p>

              <button className="mt-12 w-fit rounded-full bg-[#B8894D] px-8 py-4 uppercase tracking-[0.2em] text-white transition hover:scale-105 hover:bg-[#c79c63]">

                <span className="flex items-center gap-3">

                  Request Quote

                  <ArrowRight size={18} />

                </span>

              </button>

            </div>

            {/* RIGHT */}

            <div className="relative min-h-[520px]">

              <Image
                src="/images/cta/leather.jpg"
                alt="Luxury Leather"
                fill
                className="object-cover"
              />

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}