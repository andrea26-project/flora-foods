import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Tag from "../ui/Tag.jsx";
import Button from "../ui/Button.jsx";

export default function BrandingCase(){
  return (
    <Section id="branding">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1 space-y-4">
            <Tag>Brand System</Tag>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Branding that builds cravings</h2>
            <p className="text-neutral-700">Flavour-led palette and playful typography turn every touchpoint into an appetite cue. We design for shelf pop and scroll stops.</p>
            <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700">
              <li>Naming & tone-of-voice</li>
              <li>Logo system & icon set</li>
              <li>Packaging, POS, and shipper boxes</li>
              <li>Launch campaign & sampling kit</li>
            </ul>
            <div className="pt-2">
              <Button as="a" href="#cta">Request Media Kit</Button>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-lemon to-coral/40 p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-700">Palette</div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {["#fb7185","#fde047","#99f6e4","#60a5fa","#c084fc","#111827"].map((c) => (
                    <div key={c} className="rounded-xl border border-black/5 p-2">
                      <div className="h-12 w-full rounded-lg" style={{ background: c }} />
                      <div className="mt-2 text-[10px] font-mono text-neutral-700">{c}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="aspect-square rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-700">Packaging</div>
                <div className="mt-4 flex h-40 items-end justify-center gap-3">
                  <div className="h-36 w-16 rounded-xl bg-gradient-to-b from-coral to-rose-400" />
                  <div className="h-28 w-16 rounded-xl bg-gradient-to-b from-lemon to-amber-300" />
                  <div className="h-32 w-16 rounded-xl bg-gradient-to-b from-skyish to-blue-600" />
                </div>
                <p className="mt-4 text-xs text-neutral-600">Shelf-signal colours + big flavour callouts.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}