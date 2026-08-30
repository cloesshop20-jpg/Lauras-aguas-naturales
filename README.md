# Laura's Aguas Naturales — Sitio web

Landing page construida con **React + Vite + Tailwind CSS**.

## 1. Instalar y ejecutar

Necesitas [Node.js](https://nodejs.org) 18 o superior instalado.

```bash
cd laura-aguas
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador. Los cambios se recargan automáticamente.

Para generar la versión de producción (los archivos que subes a tu hosting):

```bash
npm run build
```

Esto crea una carpeta `dist/` lista para publicar. Puedes probarla localmente con:

```bash
npm run preview
```

## 2. Publicar el sitio en internet

Cualquiera de estas opciones funciona bien y tiene plan gratuito:

- **Vercel**: conecta tu repositorio de GitHub o arrastra la carpeta `dist/` en vercel.com/new.
- **Netlify**: arrastra la carpeta `dist/` en app.netlify.com/drop, o conecta el repositorio.
- **Cloudflare Pages**: similar a las anteriores, comando de build `npm run build`, carpeta de salida `dist`.

En todos los casos, el comando de build es `npm run build` y la carpeta de salida es `dist`.

## 3. Cambiar información del negocio (WhatsApp, redes, ubicación)

Todo está centralizado en **`src/config/site.js`**:

```js
export const WHATSAPP_NUMBER = "5213221234567"; // tu número, formato internacional sin espacios
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/tu_usuario",
  facebook: "https://facebook.com/tu_pagina",
  tiktok: "https://tiktok.com/@tu_usuario",
};
export const LOCATION = {
  city: "Puerto Vallarta, Jalisco",
  address: "Tu dirección exacta",
  schedule: "Lunes a sábado, 9:00 am – 7:00 pm",
  mapEmbedUrl: "", // opcional: URL de un mapa embebido de Google Maps
};
```

Guarda el archivo y todos los botones de WhatsApp, enlaces de redes sociales y la sección de contacto se actualizan automáticamente en todo el sitio.

## 4. Cambiar sabores, precios y descripciones

Edita **`src/data/products.js`**. Cada sabor es un objeto:

```js
{
  id: "cebada",
  name: "Cebada",
  description: "La receta original de 1996...",
  image: "PLACEHOLDER", // cambia esto por la ruta de tu foto
  badge: "La original", // opcional
}
```

Los precios se definen automáticamente para cada combinación de sabor + tamaño en el arreglo `PRODUCTS`, generado a partir de `FLAVORS` y `SIZES`. Para poner un precio, busca la línea:

```js
price: "", // TODO: REEMPLAZAR — ej. 25
```

y cámbiala por el precio que corresponda, por ejemplo `price: 25`. En cuanto agregues precios, el carrito ("Arma tu pedido") empieza a mostrar el subtotal automáticamente.

Para agregar o quitar un sabor completo, agrega o elimina un objeto del arreglo `FLAVORS` — el resto del sitio (tarjetas, selector del carrito, etc.) se actualiza solo.

## 5. Cambiar fotografías

Todas las imágenes están marcadas como **placeholders** claramente identificados (con un ícono de cámara y una etiqueta describiendo qué foto va ahí), para que sepas exactamente qué reemplazar.

Pasos:

1. Coloca tus fotografías en `public/images/sabores/` (o la carpeta que prefieras dentro de `public/`).
2. En `src/data/products.js`, cambia `image: "PLACEHOLDER"` por la ruta, por ejemplo `image: "/images/sabores/cebada.jpg"`.
3. Donde se usa `<PhotoPlaceholder ... />` (en `Hero.jsx`, `Story.jsx`, `ProductsSection.jsx`, `FlavorsSection.jsx`), reemplázalo por una etiqueta normal de imagen:

```jsx
<img src="/images/sabores/cebada.jpg" alt="Agua de cebada Laura's" className="aspect-square w-full rounded-3xl object-cover" />
```

## 6. Cambiar el logo

Actualmente el logo es texto (`Laura's Aguas Naturales`) en `src/components/Navbar.jsx` y `src/components/Footer.jsx`. Para usar un logo en imagen, reemplaza el texto por:

```jsx
<img src="/logo.svg" alt="Laura's Aguas Naturales" className="h-9" />
```

y coloca tu archivo de logo en `public/logo.svg` (o `.png`).

El ícono de la pestaña del navegador (favicon) está en `public/favicon.svg` — reemplázalo por tu propio ícono cuando lo tengas.

## 7. Estructura del proyecto

```
laura-aguas/
├─ public/               → archivos estáticos (favicon, imágenes)
├─ src/
│  ├─ components/        → cada sección de la página
│  ├─ context/           → lógica del carrito de pedidos
│  ├─ config/site.js     → WhatsApp, redes sociales, ubicación
│  ├─ data/products.js   → sabores, tamaños y precios
│  ├─ utils/whatsapp.js  → generación de mensajes de WhatsApp
│  ├─ App.jsx            → ensambla todas las secciones
│  └─ index.css          → estilos globales
├─ tailwind.config.js    → paleta de colores y tipografías
└─ index.html            → SEO, meta tags, fuentes
```

## 8. Notas importantes

- **No se inventó ningún precio, número de WhatsApp, dirección ni red social** — todo queda marcado con `PONER_AQUI` o `TODO: REEMPLAZAR` hasta que tú lo definas.
- Las fotografías son placeholders identificados; el diseño está listo para recibir tus fotografías reales sin tener que tocar el código de diseño.
- El sitio es mobile-first: revisa siempre la vista en teléfono (Chrome DevTools → modo responsive) después de cualquier cambio.
