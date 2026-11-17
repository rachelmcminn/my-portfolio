// src/data/photos.js
const images = import.meta.glob("../assets/photography/*.{jpg,jpeg,png}", {
  eager: true,
  query: {
    w: "800;1600;2400",
    format: "avif;webp;jpg", // keep jpg last: it becomes the fallback <img>
    as: "picture",
  },
  import: "default",
});

const pictures = Object.fromEntries(
  Object.entries(images).map(([path, pic]) => [path.split("/").pop(), pic]),
);

// keep your metadata here, keyed by filename
const meta = [
  { id: 1, file: "001.jpg", alt: "Trees in the summertime" },
  { id: 2, file: "002.jpg", alt: "More trees in the summertime" },
];

export const photos = meta.map((m) => ({ ...m, picture: pictures[m.file] }));
