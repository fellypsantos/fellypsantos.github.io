import type { Attachment } from 'svelte/attachments';

/** Atualiza --mx/--my com a posição do ponteiro dentro do elemento (usado por .spotlight-card). */
export const spotlight: Attachment<HTMLElement> = (node) => {
  const move = (e: PointerEvent) => {
    const r = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${e.clientX - r.left}px`);
    node.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  node.addEventListener('pointermove', move);
  return () => node.removeEventListener('pointermove', move);
};
