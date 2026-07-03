"use client";

import Link from "next/link";
import Container from "../ui/Container";
import { Search, Heart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full backdrop-blur-md">
      <Container>
        <nav className="flex h-24 items-center justify-between">

          <Link href="/">
            <h2
              className="text-4xl"
              style={{
                fontFamily: "var(--font-heading)",
              }}
            >
              MGI
            </h2>
          </Link>

          <ul className="hidden lg:flex gap-10 uppercase text-sm tracking-[0.2em]">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/">Collections</Link></li>
            <li><Link href="/">Products</Link></li>
            <li><Link href="/">About</Link></li>
            <li><Link href="/">Export</Link></li>
            <li><Link href="/">Contact</Link></li>
          </ul>

          <div className="flex items-center gap-4">

            <Search size={20} />

            <Heart size={20} />

            <Button
              className="hidden lg:flex"
            >
              Request Quote
            </Button>

            <Menu className="lg:hidden" />

          </div>

        </nav>
      </Container>
    </header>
  );
}