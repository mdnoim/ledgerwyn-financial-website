import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" className="shell py-20 md:py-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-lg font-medium lg:col-span-3">{about.heading}</h2>
        <p className="text-2xl leading-snug tracking-[-0.02em] md:text-[2rem] lg:col-span-9">{about.body}</p>
      </div>
    </section>
  );
}
