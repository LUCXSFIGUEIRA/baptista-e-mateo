// Comportamentos leves que não dependem de animação (rodam também com movimento reduzido).
export function initUI() {
  // Header ganha fundo sólido depois de sair do topo
  const header = document.querySelector<HTMLElement>('[data-header]');
  const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
  if (header && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => header.toggleAttribute('data-scrolled', !e.isIntersecting)).observe(sentinel);
  }
}
