/** Transforme « *mot* » en surlignage jaune de la charte. Contenu interne uniquement. */
export function hl(text: string, animate = true): string {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*([^*]+)\*/g, `<span class="hl${animate ? ' hl-anim' : ''}">$1</span>`);
}

/** Version texte brut (balises title, meta, données structurées) */
export const plain = (text: string) => text.replace(/\*/g, '');
