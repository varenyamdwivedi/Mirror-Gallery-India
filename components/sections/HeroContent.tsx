import HeroButtons from "./HeroButtons";
import HeroFeatures from "./HeroFeatures";

export default function HeroContent() {
  return (
    <div className="max-w-140">

      <div className="mb-10">

        <p className="mb-4 text-xs uppercase tracking-[0.45em] text-[#A67C52]">
          Heritage • Craftsmanship • Elegance
        </p>

        <div className="h-px w-28 bg-[#A67C52]" />

      </div>

      <h1
        className="leading-[0.92] text-[72px]"
        style={{
          fontFamily: "var(--font-heading)",
        }}
      >
        Crafted in Leather.
        <br />
        Defined by <span className="text-[#B8894D]">Luxury.</span>
      </h1>

      <p className="mt-8 max-w-[520px] text-lg leading-8 text-neutral-600">
        Discover our exclusive collection of handcrafted leather mirrors,
        furniture and lifestyle accessories created with timeless elegance
        and exceptional craftsmanship.
      </p>

      <HeroButtons />

      <HeroFeatures />

    </div>
  );
}