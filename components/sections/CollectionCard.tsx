import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  image: string;
  products: string;
}

export default function CollectionCard({
  title,
  image,
  products,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative overflow-hidden">

        <Image
          src={image}
          alt={title}
          width={500}
          height={400}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
        />

      </div>

      <div className="flex items-center justify-between p-6">

        <div>

          <h3
            className="text-3xl"
            style={{
              fontFamily: "var(--font-heading)",
            }}
          >
            {title}
          </h3>

          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-neutral-500">
            {products}
          </p>

        </div>

        <div className="rounded-full bg-[#B8894D] p-3 text-white transition group-hover:rotate-45">
          <ArrowUpRight size={20} />
        </div>

      </div>

    </div>
  );
}