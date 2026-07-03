import { ArrowRight, Download } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex gap-5">

      <button className="flex items-center gap-3 rounded-md bg-[#B8894D] px-8 py-4 text-sm uppercase tracking-[0.2em] text-white transition hover:scale-105">

        Explore Collection

        <ArrowRight size={18} />

      </button>

      <button className="flex items-center gap-3 rounded-md border border-[#B8894D] px-8 py-4 text-sm uppercase tracking-[0.2em] transition hover:bg-[#B8894D] hover:text-white">

        View Catalogue

        <Download size={18} />

      </button>

    </div>
  );
}