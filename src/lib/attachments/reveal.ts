import type { Attachment } from 'svelte/attachments';

/** Revela o elemento com fade + blur quando ele entra na tela. */
export function reveal(delay = 0): Attachment<HTMLElement> {
  return (node) => {
    node.dataset.reveal = '';
    node.style.setProperty('--delay', `${delay}ms`);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(node);

    return () => io.disconnect();
  };
}
