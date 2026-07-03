import Image from "next/image";
import Container from "../ui/Container";

const stats = [
  {
    number: "20+",
    title: "Years of Craftsmanship",
  },
  {
    number: "100+",
    title: "Luxury Designs",
  },
  {
    number: "15+",
    title: "Countries Served",
  },
];

export default function AboutSection() {
  return (
    <section className="py-32">

      <Container>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <div>

            <p className="uppercase tracking-[0.35em] text-[#B8894D]">
              ABOUT US
            </p>

            <h2
              className="mt-5 text-6xl leading-tight"
              style={{
                fontFamily: "var(--font-heading)",
              }}
            >
              Where Heritage Meets Contemporary Luxury
            </h2>

            <p className="mt-8 text-lg leading-9 text-neutral-600">
              Mirror Gallery India designs and manufactures handcrafted leather
              furniture, mirrors and luxury décor for residences, hotels,
              architects and interior designers across the world.
            </p>

            <p className="mt-6 text-lg leading-9 text-neutral-600">
              Every piece is built by skilled artisans using premium leather,
              brass detailing and carefully selected materials to ensure timeless
              elegance and lasting quality.
            </p>

            <div className="mt-14 grid grid-cols-3 gap-8">

              {stats.map((item) => (

                <div key={item.title}>

                  <h3 className="text-5xl font-light text-[#B8894D]">
                    {item.number}
                  </h3>

                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-neutral-600">
                    {item.title}
                  </p>

                </div>

              ))}

            </div>

          </div>

          <div>

            <Image
              src="/images/about/factory.jpg"
              alt="Mirror Gallery India"
              width={700}
              height={900}
              className="rounded-[32px] object-cover shadow-xl"
            />

          </div>

        </div>

      </Container>
    </section>
  );
}
