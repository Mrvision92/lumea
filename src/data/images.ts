import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/products/**/*.{jpg,png}', {
  eager: true,
});

/** Récupère une image produit par son chemin court, ex. « m01/ia-01-jour-clair.png » */
export function productImage(path: string): ImageMetadata {
  const mod = files[`/src/assets/products/${path}`];
  if (!mod) throw new Error(`Image introuvable : ${path}`);
  return mod.default;
}

export type Visual = {
  src: ImageMetadata;
  alt: string;
  /** « ia » : illustration générée par IA ; « illustration » : visuel d’ambiance fourni, non contractuel */
  kind: 'ia' | 'illustration';
  label?: string;
};

export function visual(path: string, alt: string, label?: string): Visual {
  return {
    src: productImage(path),
    alt,
    kind: path.includes('/ia-') ? 'ia' : 'illustration',
    label,
  };
}
