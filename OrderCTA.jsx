import { buildGenericOrderLink } from "../utils/whatsapp";

export default function OrderCTA() {
  return (
    <section className="bg-clay text-cream py-16 md:py-20">
      <div className="container-page text-center max-w-xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-semibold">
          ¿Se te antojó?
        </h2>
        <p className="mt-4 text-cream/85 text-lg">
          Recibe tus aguas favoritas directamente en tu domicilio.
        </p>
        <a
          href={buildGenericOrderLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-cream text-clay px-8 py-4 text-base font-semibold hover:bg-white transition-colors"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </section>
  );
}
