import { BRAND, SOCIAL_LINKS } from "../config/site";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sabores", label: "Sabores" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#mayoreo", label: "Mayoreo" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = Object.entries(SOCIAL_LINKS).filter(([, url]) => url);

  return (
    <footer className="bg-ink text-cream/70 py-12">
      <div className="container-page flex flex-col md:flex-row md:items-start md:justify-between gap-10">
        <div>
          <p className="font-display text-xl font-semibold text-cream">{BRAND.name}</p>
          <p className="mt-2 text-sm">{BRAND.tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-cream transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {socials.length > 0 && (
          <ul className="flex gap-4 text-sm capitalize">
            {socials.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="container-page mt-10 pt-6 border-t border-cream/10 text-xs text-cream/50">
        © {year} {BRAND.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
