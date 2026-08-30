import { useState } from "react";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { FLAVORS, SIZES, PRODUCTS } from "../data/products";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { useCart } from "../context/CartContext";
import { buildOrderWhatsAppLink } from "../utils/whatsapp";

const PRESENTATIONS = [
  {
    id: "1l",
    title: "1 litro",
    description: "Ideal para compartir o disfrutar durante el día.",
  },
  {
    id: "500ml",
    title: "500 ml",
    description: "Perfecta para llevar.",
  },
  {
    id: "coco",
    title: "Agua de coco natural",
    description: "Disponible en 500 ml y 1 litro.",
  },
];

export default function ProductsSection() {
  return (
    <section id="presentaciones" className="bg-cream py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-lg mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            Presentaciones
          </h2>
          <p className="mt-3 text-ink/65 text-lg">
            Elige el tamaño que mejor se ajuste a tu antojo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {PRESENTATIONS.map((p) => (
            <div key={p.id}>
              <PhotoPlaceholder label={`Presentación ${p.title}`} className="aspect-[4/3] w-full" />
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-1 text-ink/60">{p.description}</p>
            </div>
          ))}
        </div>

        <OrderBuilder />
      </div>
    </section>
  );
}

function OrderBuilder() {
  const { items, addItem, updateQuantity, removeItem, subtotal, hasAnyPrice } = useCart();
  const [flavorId, setFlavorId] = useState(FLAVORS[0].id);
  const [sizeId, setSizeId] = useState(SIZES[0].id);

  function handleAdd() {
    const product = PRODUCTS.find((p) => p.flavorId === flavorId && p.size === SIZES.find(s => s.id === sizeId)?.label);
    if (product) addItem(product);
  }

  return (
    <div className="bg-paper rounded-3xl p-6 md:p-10 shadow-sm">
      <div className="flex items-center gap-2.5 mb-6">
        <ShoppingBag size={22} className="text-leaf" />
        <h3 className="font-display text-2xl font-semibold text-ink">Arma tu pedido</h3>
      </div>

      <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-3">
        <select
          value={flavorId}
          onChange={(e) => setFlavorId(e.target.value)}
          className="rounded-xl border border-ink/15 bg-cream px-4 py-3.5 text-ink font-medium"
          aria-label="Elegir sabor"
        >
          {FLAVORS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>

        <select
          value={sizeId}
          onChange={(e) => setSizeId(e.target.value)}
          className="rounded-xl border border-ink/15 bg-cream px-4 py-3.5 text-ink font-medium"
          aria-label="Elegir tamaño"
        >
          {SIZES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>

        <button
          onClick={handleAdd}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-leaf text-cream px-5 py-3.5 font-semibold hover:bg-leaf-dark transition-colors"
        >
          <Plus size={18} /> Agregar
        </button>
      </div>

      {items.length > 0 && (
        <div className="mt-8 divide-y divide-ink/10">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-3.5 gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-ink truncate">{item.name}</p>
                <p className="text-sm text-ink/55">{item.size}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1 bg-cream rounded-full px-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 text-ink/70 hover:text-leaf"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="w-5 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 text-ink/70 hover:text-leaf"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-ink/40 hover:text-clay"
                  aria-label={`Quitar ${item.name}`}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-ink/70">
            {hasAnyPrice ? (
              <>
                Subtotal:{" "}
                <span className="font-semibold text-ink">${subtotal.toFixed(2)} MXN</span>
              </>
            ) : (
              "Confirmamos el total por WhatsApp."
            )}
          </p>
          <a
            href={buildOrderWhatsAppLink(items)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center rounded-full bg-leaf text-cream px-7 py-3.5 font-semibold hover:bg-leaf-dark transition-colors"
          >
            Pedir por WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
