import { Store, Hotel, Coffee, PartyPopper } from "lucide-react";
import { buildWholesaleLink } from "../utils/whatsapp";

const AUDIENCES = [
  { icon: Coffee, label: "Restaurantes y cafeterías" },
  { icon: Hotel, label: "Hoteles" },
  { icon: Store, label: "Tiendas y kioscos" },
  { icon: PartyPopper, label: "Eventos" },
];

export default function Business() {
  return (
    <section id="mayoreo" className="bg-mango/10 py-16 md:py-24">
      <div className="container-page grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            ¿Tienes un negocio?
          </h2>
          <p className="mt-5 text-lg text-ink/70 leading-relaxed max-w-md">
            También surtimos nuestros productos para negocios que buscan
            ofrecer a sus clientes una opción fresca, natural y diferente.
          </p>

          <a
            href={buildWholesaleLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-ink text-cream px-7 py-4 text-base font-semibold hover:bg-leaf-dark transition-colors"
          >
            Quiero vender Laura's
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {AUDIENCES.map(({ icon: Icon, label }) => (
            <div key={label} className="bg-paper rounded-2xl p-6 flex flex-col gap-3">
              <Icon size={24} className="text-leaf" strokeWidth={1.8} />
              <span className="font-medium text-ink/80 text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
