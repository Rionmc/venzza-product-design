/** Venzza exposes no React components: the library is CSS classes (components/bundle.css).
 * bundle.js only mounts the icon sprite and offers helpers. */
declare namespace Venzza {
  /** The raw <svg> sprite markup from design-system/icons.svg. */
  const sprite: string;
  /** Symbol ids, e.g. "i-plus". */
  const icons: string[];
  /** Inserts the sprite once into the document so <use href="#i-…"> resolves. */
  function mountIcons(): void;
  /** Returns '<svg class="vz-icon [cls]"><use href="#i-<name>"/></svg>'. cls: "sm" | "lg" | "vz-icon--fill". */
  function icon(name: string, cls?: string): string;
}
