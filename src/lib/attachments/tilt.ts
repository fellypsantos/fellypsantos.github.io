import type { Attachment } from 'svelte/attachments';

/** Inclinação 3D suave que acompanha o ponteiro. */
export function tilt(max = 8): Attachment<HTMLElement> {
  return (node) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    node.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    node.style.transformStyle = 'preserve-3d';

    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = node.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        node.style.transform = `perspective(1200px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      node.style.transform = '';
    };

    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
    };
  };
}
