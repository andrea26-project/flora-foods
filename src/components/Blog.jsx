import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import probioticDrinks from "../assets/probiotic-drinks.jpg";
import lowSugarSnacks from "../assets/low-sugar-snacks.jpg";
import brandingCravings from "../assets/branding-cravings.jpg";

const posts = [
  {
    title: "The Gentle Guide to Probiotic Drinks",
    excerpt: "CFU explained. Kombucha vs kefir vs live sodas—simple & friendly.",
    img: probioticDrinks,
  },
  {
    title: "Snack Smarter: Low-Sugar Doesn’t Mean Low-Fun",
    excerpt: "Label-reading, sneaky sugars, and still enjoying the crunch.",
    img: lowSugarSnacks,
  },
  {
    title: "Branding that Builds Cravings",
    excerpt: "Flavour-first design, colour psychology, irresistible moments.",
    img: brandingCravings,
  },
];

export default function Blog(){
  return (
    <Section id="blog" className="bg-gradient-to-b from-white to-rose-50">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Stories, science & snack hacks</h2>
          <p className="mt-3 text-neutral-700">Readable, saveable content that grows trust and sales.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((b, idx) => (
            <article key={idx} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <img src={b.img} alt={b.title} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-neutral-900">{b.title}</h3>
                <p className="mt-1 text-sm text-neutral-700">{b.excerpt}</p>
                <div className="pt-2"><Button as="a" href="#" variant="ghost">Read More →</Button></div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}