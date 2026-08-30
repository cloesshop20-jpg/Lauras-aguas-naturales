import { Leaf, Droplets, Snowflake, Heart, Flag } from "lucide-react";
import { BENEFITS } from "../data/products";

const ICONS = { Leaf, Droplets, Snowflake, Heart, Flag };

export default function WhyUs() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="container-page">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink max-w-md">
          ¿Por qué Laura's?
        </h2>

        <div className="mt-11 grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {BENEFITS.map((b) => {
            const Icon = ICONS[b.icon];
            return (
              <div key={b.title}>
                <div className="w-12 h-12 rounded-full bg-leaf/10 flex items-center justify-center text-leaf">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink/60 leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
