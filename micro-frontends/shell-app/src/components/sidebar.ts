/**
 * Shell sidebar component.
 * Renders the navigation sidebar with links to micro-frontend apps.
 */

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: '&#9776;' },
  { label: 'Store Builder', path: '/store', icon: '&#128722;' },
  { label: 'Products', path: '/store/products', icon: '&#128230;' },
  { label: 'Orders', path: '/store/orders', icon: '&#128196;' },
  { label: 'Analytics', path: '/analytics', icon: '&#128200;' },
  { label: 'Settings', path: '/settings', icon: '&#9881;' },
];

export function renderSidebar(container: HTMLElement): void {
  const navHtml = NAV_ITEMS.map(
    (item) => `
    <a href="${item.path}" data-route class="sidebar-link">
      <span class="sidebar-icon">${item.icon}</span>
      <span class="sidebar-label">${item.label}</span>
    </a>
  `
  ).join('');

  container.innerHTML = `
    <div class="shell-sidebar">
      <nav class="sidebar-nav">
        ${navHtml}
      </nav>
    </div>
  `;
}
