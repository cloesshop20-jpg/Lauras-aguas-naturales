import { FLAVORS } from "../data/products";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { buildWhatsAppLink } from "../config/site";

export default function FlavorsSection() {
  return (
    <section id="sabores" className="bg-paper py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-lg mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            Encuentra tu favorita
          </h2>
          <p className="mt-3 text-ink/65 text-lg">
            Más de 15 sabores preparados para disfrutar bien fríos.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {FLAVORS.map((flavor) => (
            <FlavorCard key={flavor.id} flavor={flavor} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlavorCard({ flavor }) {
  const link = buildWhatsAppLink(
    `Hola Laura's Aguas Naturales 👋\nMe interesa el agua de ${flavor.name}. ¿Me pueden confirmar disponibilidad y precio?`
  );

  return (
    <div className="group">
      <div className="relative">
        <PhotoPlaceholder label={flavor.name} className="aspect-square w-full rounded-3xl" />
        {flavor.badge && (
          <span className="absolute top-3 left-3 bg-cream text-leaf-dark text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            {flavor.badge}
          </span>
        )}
      </div>

      <h3 className="mt-3.5 font-display text-lg font-semibold text-ink">
        {flavor.name}
      </h3>
      <p className="mt-1 text-sm text-ink/60 leading-snug">{flavor.description}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm font-semibold text-leaf hover:text-leaf-dark transition-colors"
      >
        Pedir
      </a>
    </div>
  );
}
