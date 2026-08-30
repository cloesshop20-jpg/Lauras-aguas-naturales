import PhotoPlaceholder from "./PhotoPlaceholder";
import { buildGenericOrderLink } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Organic background shape */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-56 w-[640px] h-[640px] rounded-full bg-leaf/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute top-24 -left-40 w-[360px] h-[360px] rounded-full bg-mango/10 blur-2xl"
      />

      <div className="container-page relative grid md:grid-cols-2 gap-12 md:gap-8 items-center pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="max-w-xl">
          <span className="inline-block text-sm font-semibold text-leaf bg-leaf/10 rounded-full px-4 py-1.5 mb-6">
            Desde 1996
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-[3.4rem] leading-[1.06] font-semibold text-ink">
            Aguas naturales que saben a casa
          </h1>

          <p className="mt-6 text-lg text-ink/70 leading-relaxed">
            Elaboradas artesanalmente con ese sabor fresco y auténtico que nos
            acompaña desde 1996.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
            <a
              href={buildGenericOrderLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center rounded-full bg-leaf text-cream px-7 py-4 text-base font-semibold hover:bg-leaf-dark transition-colors"
            >
              Pedir ahora
            </a>
            <a
              href="#sabores"
              className="inline-flex justify-center items-center rounded-full border-2 border-ink/15 text-ink px-7 py-4 text-base font-semibold hover:border-leaf hover:text-leaf transition-colors"
            >
              Conoce nuestros sabores
            </a>
          </div>
        </div>

        <div className="relative">
          <PhotoPlaceholder
            label="Fotografía: botellas Laura's con hielo, gotas de condensación y frutas frescas — estética publicitaria"
            className="aspect-[4/5] md:aspect-[9/10] w-full"
            droplet
          />
        </div>
      </div>

      <WaveDivider />
    </section>
  );
}

function WaveDivider() {
  return (
    <div className="wave-divider text-cream" aria-hidden="true">
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-full">
        <path
          d="M0,32 C240,64 480,0 720,20 C960,40 1200,64 1440,24 L1440,64 L0,64 Z"
          fill="#FFFDF9"
        />
      </svg>
    </div>
  );
}
