import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import Container from "../ui/Container";

export default function Hero() {
  return (
    <section className="bg-background pt-32 pb-20">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          <HeroContent />

          <HeroImage />

        </div>
      </Container>
    </section>
  );
}