import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Tag from "../ui/Tag.jsx";
import Button from "../ui/Button.jsx";
import gingerLime from "../assets/ginger-lime.jpg";
import matchaCoconut from "../assets/matcha-coconut.jpg";
import cacaoSeasalt from "../assets/cacao-seasalt.jpg"

/** Product image with subtle float animation */
function ProductShot({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={
        // put images *behind* the headline and add gentle motion
        "z-0 select-none drop-shadow-xl rounded-xl border border-white/60 " +
        "bg-white/40 backdrop-blur-sm will-change-transform " +
        "animate-[floatA_12s_ease-in-out_infinite] " +
        className
      }
      loading="eager"
    />
  );
}

export default function Hero() {
  return (
    <Section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-lemon/30 to-skyish/20">
      {/* floating accent blobs behind products */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-60 w-60 rounded-full bg-lemon/40 blur-3xl" />
        <div className="absolute -right-16 top-10 h-56 w-56 rounded-full bg-coral/30 blur-3xl" />
        <div className="absolute right-24 bottom-6 h-40 w-40 rounded-full bg-mint/40 blur-3xl" />
      </div>

      <Container>
        <div className="mx-auto grid max-w-4xl gap-8 text-center">
          <div className="flex items-center justify-center gap-2">
            <Tag>Colorful Wellness</Tag>
            <Tag>Probiotic Joy</Tag>
            <Tag>Snack Bright</Tag>
          </div>

          {/* Headline + product photos */}
          <div className="relative mx-auto max-w-3xl">
            {/* Left product can (floats slowly up/down) */}
            <ProductShot
              src={gingerLime}
              alt="Live soda — ginger lime can"
              className="hidden md:block absolute -left-40 top-2 h-48 w-36 object-cover rotate-[-8deg]"
            />
            {/* Right product pouch (slightly different phase) */}
            <img
              src={matchaCoconut}
              alt="Glow bites — matcha & coconut pouch"
              className="hidden md:block absolute -right-56 top-20 h-56 w-40 object-cover rotate-6
             z-0 select-none drop-shadow-xl rounded-xl border border-white/60
             bg-white/40 backdrop-blur-sm will-change-transform
             animate-[floatB_13s_ease-in-out_infinite]"
  loading="eager"
            />
            {/* Small bar at bottom-right */}
            <img
              src={cacaoSeasalt}
              alt="Protein bar — cacao & sea salt"
              className="hidden md:block absolute -right-40 -bottom-6 h-28 w-44 object-cover rotate-[-4deg]
             z-0 select-none drop-shadow-xl rounded-xl border border-white/60
             bg-white/40 backdrop-blur-sm will-change-transform
             animate-[floatA_10s_ease-in-out_infinite]"
  loading="eager"
            />

            {/* Headline is ABOVE images */}
            <h1 className="relative z-10 px-4 text-4xl font-extrabold tracking-tight text-neutral-900 md:text-6xl">
              Wellness that pops. <span className="text-coral">Flavour that shines.</span>
            </h1>
          </div>

          <p className="mx-auto max-w-2xl text-lg text-neutral-700">
            Healthy snacks and probiotic drinks that nourish the gut and spark joy—one sip and crunch at a time.
          </p>

          <div className="mx-auto flex flex-wrap items-center justify-center gap-3">
            <Button as="a" href="#products">Explore Products</Button>
            <Button as="a" href="#branding" variant="secondary">See Branding Work</Button>
            <Button as="a" href="#cta" variant="ghost">Download Press Kit →</Button>
          </div>

          <div className="mt-8 grid grid-cols-2 items-start gap-4 md:grid-cols-4">
            {[
              "< 5g sugar",
              "3–5B CFU",
              "Plant protein",
              "Vegan-friendly",
              "Recyclable",
              "Small-batch",
              "No fake flavours",
              "Cafés & retailers",
            ].map((b) => (
              <div
                key={b}
                className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800 shadow-sm"
              >
                {b}
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* keyframes for subtle float */}
      <style>{`
        @keyframes floatA {
          0%   { transform: translateY(0) rotate(0deg); }
          50%  { transform: translateY(-6px) rotate(0.5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes floatB {
          0%   { transform: translateY(0) rotate(0deg); }
          50%  { transform: translateY(-8px) rotate(-0.5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
      `}</style>
    </Section>
  );
}
