import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Props = {
  id: number;
  name: string;
  image: string;
  size: string;
  finish: string;
};

export default function ProductCard({
  id,
  name,
  image,
  size,
  finish,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow transition hover:-translate-y-2 hover:shadow-xl">

      <div className="relative overflow-hidden">

        <Image
          src={image}
          alt={name}
          width={500}
          height={500}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
        />

      </div>

      <div className="p-6">

        <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          {id}
        </span>

        <h3
          className="mt-2 text-3xl"
          style={{
            fontFamily: "var(--font-heading)",
          }}
        >
          {name}
        </h3>

        <p className="mt-2 text-sm text-neutral-500">
          {size}
        </p>

        <p className="text-sm text-neutral-500">
          {finish}
        </p>

        <button className="mt-6 flex items-center gap-2 rounded-md border border-[#B8894D] px-5 py-3 text-sm uppercase tracking-[0.15em] transition hover:bg-[#B8894D] hover:text-white">
          View Details
          <ArrowUpRight size={16} />
        </button>

      </div>

    </div>
  );
}