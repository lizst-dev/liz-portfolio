/**
 * The elements matching `selector` that are on the page being looked at. Pages you leave stay in the document, hidden
 * (see Next's "preserving UI state"), so a plain query can find another page's elements.
 */
export const shown = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector)).filter((el) => el.getClientRects().length > 0);
