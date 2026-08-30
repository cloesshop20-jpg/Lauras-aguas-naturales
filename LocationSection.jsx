import { MapPin, Clock, MessageCircle, Instagram, Facebook } from "lucide-react";
import { LOCATION, SOCIAL_LINKS, WHATSAPP_NUMBER } from "../config/site";
import { buildGenericOrderLink } from "../utils/whatsapp";

export default function LocationSection() {
  return (
    <section id="contacto" className="bg-cream py-16 md:py-24">
      <div className="container-page grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            Encuéntranos
          </h2>

          <ul className="mt-8 space-y-5">
            <li className="flex gap-3.5">
              <MapPin size={22} className="text-leaf shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-ink">{LOCATION.city}</p>
                <p className="text-ink/60 text-sm">{LOCATION.address}</p>
              </div>
            </li>
            <li className="flex gap-3.5">
              <Clock size={22} className="text-leaf shrink-0 mt-0.5" />
              <p className="text-ink/70">{LOCATION.schedule}</p>
            </li>
            <li className="flex gap-3.5">
              <MessageCircle size={22} className="text-leaf shrink-0 mt-0.5" />
              <a
                href={buildGenericOrderLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-leaf font-semibold hover:text-leaf-dark"
              >
                {WHATSAPP_NUMBER === "PONER_NUMERO_AQUI" ? "Escríbenos por WhatsApp" : WHATSAPP_NUMBER}
              </a>
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            {SOCIAL_LINKS.instagram && (
              <SocialIcon href={SOCIAL_LINKS.instagram} icon={Instagram} label="Instagram" />
            )}
            {SOCIAL_LINKS.facebook && (
              <SocialIcon href={SOCIAL_LINKS.facebook} icon={Facebook} label="Facebook" />
            )}
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden bg-paper aspect-[4/3] flex items-center justify-center text-ink/40 text-sm text-center p-6">
          {LOCATION.mapEmbedUrl ? (
            <iframe
              title="Ubicación"
              src={LOCATION.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
            />
          ) : (
            "Espacio para mapa de Google Maps — agrega tu LOCATION.mapEmbedUrl en src/config/site.js"
          )}
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-11 h-11 rounded-full bg-leaf/10 text-leaf flex items-center justify-center hover:bg-leaf hover:text-cream transition-colors"
    >
      <Icon size={19} />
    </a>
  );
}
