/**
 * Shell header component.
 * Renders the top navigation bar.
 */

export function renderHeader(container: HTMLElement): void {
  container.innerHTML = `
    <div class="shell-header">
      <div class="header-brand">
        <h1>Provider SaaS</h1>
      </div>
      <div class="header-search">
        <input type="search" placeholder="Search..." />
      </div>
      <div class="header-actions">
        <button class="header-btn" title="Notifications">
          <span class="icon">&#128276;</span>
        </button>
        <div class="header-user">
          <span id="user-name">Guest</span>
        </div>
      </div>
    </div>
  `;

  // Update user name on auth events
  window.addEventListener('auth:login', ((event: CustomEvent) => {
    const nameEl = document.getElementById('user-name');
    if (nameEl && event.detail) {
      nameEl.textContent = `${event.detail.firstName} ${event.detail.lastName}`;
    }
  }) as EventListener);
}
