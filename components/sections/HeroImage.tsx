import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="flex justify-end">

      <Image
        src="/images/hero/mirror-trunk.png"
        alt="Mirror Gallery India"
        width={620}
        height={760}
        priority
        className="rounded-[30px] object-cover shadow-2xl"
      />

    </div>
  );
}