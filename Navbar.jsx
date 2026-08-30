import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, buildWhatsAppLink } from "../config/site";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sabores", label: "Sabores" },
  { href: "#presentaciones", label: "Presentaciones" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#mayoreo", label: "Mayoreo" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur-sm shadow-sm" : "bg-cream/60 backdrop-blur-sm"
      }`}
    >
      <nav className="container-page flex items-center justify-between h-16 md:h-20">
        <a href="#inicio" className="font-display text-lg md:text-xl font-semibold text-leaf-dark">
          {BRAND.name}
        </a>

        <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium text-ink/80">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-leaf transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={buildWhatsAppLink("Hola, quiero hacer un pedido de Laura's Aguas Naturales.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center rounded-full bg-leaf text-cream px-5 py-2.5 text-sm font-semibold hover:bg-leaf-dark transition-colors"
        >
          Pedir ahora
        </a>

        <button
          className="md:hidden text-ink p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream border-t border-ink/10">
          <ul className="container-page py-4 flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-ink/85 border-b border-ink/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={buildWhatsAppLink("Hola, quiero hacer un pedido de Laura's Aguas Naturales.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block text-center rounded-full bg-leaf text-cream px-5 py-3.5 text-base font-semibold"
              >
                Pedir ahora
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
