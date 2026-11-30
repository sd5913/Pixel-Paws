// Draw stars directly; external SVG filters on HTML images are unreliable in
// WKWebView. Coordinates match both existing 2533 × 2715 result panels.
export function renderRoundRating(element, value) {
  const stars = Math.max(0, Math.min(3, Math.floor(Number(value) || 0)));
  element.dataset.stars = String(stars);
  element.setAttribute('aria-label', `${stars} out of 3 stars`);
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 2533 2715');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const backing = document.createElementNS(ns, 'rect');
  for (const [key, val] of Object.entries({ x: 650, y: 1815, width: 1230, height: 340, fill: '#f3f5f2' })) backing.setAttribute(key, val);
  svg.append(backing);
  for (let i = 0; i < 3; i++) {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M0 -137 L44 -54 L139 -40 L69 27 L85 125 L0 80 L-85 125 L-69 27 L-139 -40 L-44 -54 Z');
    path.setAttribute('transform', `translate(${832 + i * 434} 1989)`);
    path.setAttribute('fill', i < stars ? '#fff89f' : '#b4b4b9');
    path.setAttribute('stroke', '#595858');
    path.setAttribute('stroke-width', '17');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('data-earned', String(i < stars));
    svg.append(path);
  }
  element.replaceChildren(svg);
}
