const runs = new WeakMap();

export function clearResultConfetti(container) {
  runs.delete(container);
  container.replaceChildren();
}

// Wait for the modal's first paint and use pixels instead of container-query units.
export function playResultConfetti(container) {
  clearResultConfetti(container);
  const run = {}; runs.set(container, run);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (runs.get(container) !== run || !container.closest('dialog')?.open) return;
    const width = container.parentElement.getBoundingClientRect().width;
    if (!width) return;
    const colors = ['#ffd05c', '#f78962', '#5bbbd2', '#ef9aab', '#fff2b1'];
    const pieces = [];
    for (let i = 0; i < 24; i++) {
      const paper = document.createElement('span');
      const direction = i % 2 ? 1 : -1;
      const properties = {
        paper: colors[i % colors.length],
        spread: `${direction * (8 + i % 12 * 2.7) * width / 100}px`,
        rise: `${-(15 + i % 7 * 4) * width / 100}px`,
        fall: `${width * .1}px`,
        spin: `${direction * (120 + i * 19)}deg`,
        delay: `${i % 4 * 28}ms`,
        'paper-width': `${width * (i % 3 ? .025 : .021)}px`,
        'paper-height': `${width * (i % 3 ? .046 : .021)}px`,
      };
      for (const [key, value] of Object.entries(properties)) paper.style.setProperty('--' + key, value);
      pieces.push(paper);
    }
    container.replaceChildren(...pieces);
  }));
}
