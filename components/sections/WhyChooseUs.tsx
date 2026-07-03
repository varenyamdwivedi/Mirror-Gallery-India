import {
  Gem,
  Hammer,
  Globe,
  ShieldCheck,
} from "lucide-react";

import Container from "../ui/Container";

const features = [
  {
    icon: Gem,
    title: "Premium Leather",
    text: "Only the finest leather sourced from trusted suppliers.",
  },
  {
    icon: Hammer,
    title: "Handcrafted",
    text: "Each product is carefully handcrafted by skilled artisans.",
  },
  {
    icon: Globe,
    title: "Worldwide Delivery",
    text: "Export quality packaging and global shipping.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    text: "Every product passes multiple quality inspections.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-[#faf8f4]">

      <Container>

        <div className="text-center">

          <p className="uppercase tracking-[0.35em] text-[#B8894D]">
            WHY CHOOSE US
          </p>

          <h2
            className="mt-4 text-6xl"
            style={{
              fontFamily: "var(--font-heading)",
            }}
          >
            Excellence in Every Detail
          </h2>

        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

          {features.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="rounded-3xl bg-white p-10 text-center shadow transition hover:-translate-y-2 hover:shadow-xl"
              >

                <Icon
                  className="mx-auto text-[#B8894D]"
                  size={40}
                />

                <h3 className="mt-6 text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-neutral-600 leading-7">
                  {item.text}
                </p>

              </div>

            );

          })}

        </div>

      </Container>

    </section>
  );
}