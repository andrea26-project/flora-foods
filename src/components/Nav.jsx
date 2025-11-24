import React from "react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";

export default function Nav(){
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <Container className="relative">
        <div className="relative flex h-16 items-center justify-between gap-6">
          {/* Brand lockup — simplified, no gradient glow */}
          <a href="#" className="inline-flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-coral to-lemon ring-2 ring-white" />
            <div className="text-lg font-extrabold tracking-tight">
              flora.&nbsp;<span className="font-medium text-neutral-500">foods</span>
            </div>
          </a>

          {/* Clean nav */}
          <nav className="hidden items-center gap-6 md:flex text-sm font-medium text-neutral-700">
            <a href="#products" className="hover:text-coral hover:underline decoration-wavy decoration-lemon/60">Products</a>
            <a href="#benefits" className="hover:text-coral hover:underline decoration-wavy decoration-lemon/60">Benefits</a>
            <a href="#branding" className="hover:text-coral hover:underline decoration-wavy decoration-lemon/60">Branding</a>
            <a href="#stockists" className="hover:text-coral hover:underline decoration-wavy decoration-lemon/60">Stockists</a>
            <a href="#stories" className="hover:text-coral hover:underline decoration-wavy decoration-lemon/60">Stories</a>
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-2">
            <Button as="a" href="#cta" variant="secondary" size="md">Stock Us</Button>
            <Button as="a" href="#cta" size="md">Get Samples</Button>
          </div>
        </div>
      </Container>

      {/* Refined, minimal marquee */}
      <div className="hidden md:block border-t border-neutral-200/70 bg-white/70">
        <div className="relative overflow-hidden">
          <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap py-2 text-xs font-semibold text-neutral-800">
            {Array.from({length: 12}).map((_,i)=>(
              <span key={i} className="mx-6 inline-flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" />
                gut-happy • low sugar • real flavour • recyclable • small-batch
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-lemon" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </header>
  );
}
