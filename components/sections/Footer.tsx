import Container from "../ui/Container";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">

      <Container>

        <div className="grid gap-16 py-24 lg:grid-cols-4">

          <div>

            <h2
              className="text-4xl"
              style={{
                fontFamily: "var(--font-heading)",
              }}
            >
              Mirror Gallery India
            </h2>

            <p className="mt-6 leading-8 text-neutral-400">
              Luxury handcrafted leather furniture,
              mirrors and décor pieces designed for
              residences, hotels and interior designers worldwide.
            </p>

          </div>

          <div>

            <h3 className="mb-6 uppercase tracking-[0.25em] text-[#C89B5A]">
              Collections
            </h3>

            <ul className="space-y-4 text-neutral-400">

              <li>Mirrors</li>
              <li>Tables</li>
              <li>Storage & Trunks</li>
              <li>Mini Bars</li>
              <li>Accessories</li>

            </ul>

          </div>

          <div>

            <h3 className="mb-6 uppercase tracking-[0.25em] text-[#C89B5A]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-neutral-400">

              <li>Home</li>
              <li>About</li>
              <li>Products</li>
              <li>Export</li>
              <li>Contact</li>

            </ul>

          </div>

          <div>

            <h3 className="mb-6 uppercase tracking-[0.25em] text-[#C89B5A]">
              Contact
            </h3>

            <div className="space-y-5 text-neutral-400">

              <div className="flex items-center gap-3">
                <Phone size={18} />
                +91 XXXXX XXXXX
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                info@mirrorgalleryindia.com
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} />
                Noida, Uttar Pradesh, India
              </div>

            </div>

            <div className="mt-10 flex gap-5">

              {/* Inline Instagram SVG to avoid missing export from lucide-react */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-neutral-400"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>

              {/* Inline Facebook SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
                <path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3.3l.7-4H15V6a1 1 0 0 1 1-1h2z" />
              </svg>

              {/* Inline LinkedIn SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2c-1.1 0-2 .9-2 2v7h-4v-14h4v2" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>

            </div>

          </div>

        </div>

        <div className="border-t border-neutral-800 py-8 text-center text-sm text-neutral-500">

          © 2026 Mirror Gallery India. All Rights Reserved.

        </div>

      </Container>

    </footer>
  );
}
