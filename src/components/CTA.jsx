import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";

export default function CTA(){
  return (
    <Section id="cta">
      <Container>
        <div className="grid items-center gap-6 rounded-3xl border border-neutral-200 bg-gradient-to-br from-coral to-skyish p-8 text-white shadow-sm md:grid-cols-3">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-extrabold tracking-tight">Let’s get your community snacking smarter</h3>
            <p className="mt-2 text-white/90">Tell us about your venue or audience. We’ll share samples, pricing, and a mini launch plan tailored to you.</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Button as="a" href="#" variant="secondary">Request Samples</Button>
            <Button as="a" href="#" className="bg-white/10 text-white ring-white/40 hover:bg-white/20">Book a Call</Button>
          </div>
        </div>
        <form className="mx-auto mt-6 grid max-w-3xl gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm md:grid-cols-[1.6fr_1fr_auto]">
          <input className="h-11 rounded-xl border border-neutral-200 px-3 text-sm outline-none focus:border-neutral-400" placeholder="Your email" />
          <input className="h-11 rounded-xl border border-neutral-200 px-3 text-sm outline-none focus:border-neutral-400" placeholder="Business / Role" />
          <Button>Subscribe</Button>
        </form>
      </Container>
    </Section>
  );
}