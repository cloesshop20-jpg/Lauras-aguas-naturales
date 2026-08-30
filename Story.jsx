import PhotoPlaceholder from "./PhotoPlaceholder";
import { BRAND } from "../config/site";

export default function Story() {
  return (
    <section id="nosotros" className="bg-leaf-dark text-cream py-16 md:py-24">
      <div className="container-page grid md:grid-cols-2 gap-12 items-center">
        <PhotoPlaceholder
          label="Fotografía familiar o del proceso de elaboración artesanal"
          className="aspect-[4/5] w-full order-2 md:order-1"
        />

        <div className="order-1 md:order-2 max-w-lg">
          <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight">
            Una historia que comenzó en {BRAND.foundedYear}
          </h2>
          <p className="mt-6 text-cream/80 text-lg leading-relaxed">
            Lo que comenzó en 1996 con una receta familiar de agua de cebada
            se convirtió, con los años, en Laura's Aguas Naturales.
          </p>
          <p className="mt-4 text-cream/80 text-lg leading-relaxed">
            Conservamos esa esencia artesanal y ese sabor que nos recuerda a
            casa, mientras seguimos creando nuevos sabores para compartirlos
            con más personas.
          </p>
        </div>
      </div>
    </section>
  );
}
