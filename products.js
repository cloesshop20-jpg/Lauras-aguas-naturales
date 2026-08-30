// ─────────────────────────────────────────────────────────────
// CATÁLOGO DE PRODUCTOS
// Estructura central: edita nombres, precios, imágenes y
// descripciones aquí. No necesitas tocar ningún componente.
//
// image: coloca tus fotografías reales en /public/images/sabores/
// y reemplaza la ruta (ej. "/images/sabores/cebada.jpg").
// Mientras tanto se muestra un placeholder identificado.
// price: déjalo en "" hasta definirlo — el sitio lo maneja con
// naturalidad ("Precio a consultar") en vez de mostrar $0.
// ─────────────────────────────────────────────────────────────

export const FLAVORS = [
  {
    id: "cebada",
    name: "Cebada",
    description: "La receta original de 1996. Suave, cremosa y con un toque de canela.",
    image: "PLACEHOLDER",
    badge: "La original",
  },
  {
    id: "arroz-coco",
    name: "Arroz con coco",
    description: "Dulzura tropical con pedacitos de coco fresco.",
    image: "PLACEHOLDER",
  },
  {
    id: "jamaica",
    name: "Jamaica",
    description: "Flor de jamaica reposada, ácida y refrescante.",
    image: "PLACEHOLDER",
  },
  {
    id: "limon-hierbabuena-chia",
    name: "Limón con hierbabuena y chía",
    description: "Limón recién exprimido, hierbabuena y semillas de chía.",
    image: "PLACEHOLDER",
  },
  {
    id: "maracuya",
    name: "Maracuyá",
    description: "Pulpa de maracuyá natural, dulce y ligeramente ácida.",
    image: "PLACEHOLDER",
  },
  {
    id: "guanabana",
    name: "Guanábana",
    description: "Cremosa y aromática, hecha con guanábana madura.",
    image: "PLACEHOLDER",
  },
  {
    id: "pina",
    name: "Piña",
    description: "Piña fresca colada a mano, dulce sin exagerar.",
    image: "PLACEHOLDER",
  },
  {
    id: "naranja",
    name: "Naranja",
    description: "Naranja recién exprimida, sin conservadores.",
    image: "PLACEHOLDER",
  },
  {
    id: "lima",
    name: "Lima",
    description: "Un cítrico distinto: fresco, ligero y poco común.",
    image: "PLACEHOLDER",
  },
  {
    id: "arrayan",
    name: "Arrayán",
    description: "Sabor tradicional mexicano, dulce y herbal.",
    image: "PLACEHOLDER",
  },
  {
    id: "frutas",
    name: "Frutas",
    description: "Mezcla de frutas de temporada, diferente cada semana.",
    image: "PLACEHOLDER",
  },
  {
    id: "coco-natural",
    name: "Agua de coco natural",
    description: "Coco 100% natural, tal como sale de la fruta.",
    image: "PLACEHOLDER",
    badge: "100% natural",
  },
];

export const SIZES = [
  { id: "500ml", label: "500 ml", description: "Perfecta para llevar." },
  { id: "1l", label: "1 litro", description: "Ideal para compartir o disfrutar durante el día." },
];

// Combinación sabor + tamaño → producto vendible (para el carrito).
// price queda vacío intencionalmente: complétalo cuando definas tus precios.
export const PRODUCTS = FLAVORS.flatMap((flavor) =>
  SIZES.map((size) => ({
    id: `${flavor.id}-${size.id}`,
    flavorId: flavor.id,
    name: flavor.name,
    size: size.label,
    price: "", // TODO: REEMPLAZAR — ej. 25
    image: flavor.image,
    description: flavor.description,
    available: true,
  }))
);

export const BENEFITS = [
  {
    icon: "Leaf",
    title: "Ingredientes seleccionados",
    description: "Fruta fresca y de temporada, sin atajos.",
  },
  {
    icon: "Droplets",
    title: "Elaboración artesanal",
    description: "Preparadas a mano, todos los días.",
  },
  {
    icon: "Snowflake",
    title: "Siempre fresca y bien fría",
    description: "Del preparado a tu vaso, sin escalas.",
  },
  {
    icon: "Heart",
    title: "Receta con historia familiar",
    description: "La misma esencia desde 1996.",
  },
  {
    icon: "Flag",
    title: "Sabor mexicano auténtico",
    description: "Tradición que se nota en cada trago.",
  },
];
