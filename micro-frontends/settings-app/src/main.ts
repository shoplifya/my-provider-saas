/**
 * Settings Micro-Frontend
 *
 * Manages store settings:
 * - General settings (name, description, logo)
 * - Custom domain management
 * - Payment gateway configuration
 * - Subscription management
 * - Theme customization
 * - Team members and roles
 * - API keys
 */

interface SettingsSection {
  id: string;
  title: string;
  icon: string;
}

const SETTINGS_SECTIONS: SettingsSection[] = [
  { id: 'general', title: 'General', icon: '⚙️' },
  { id: 'domain', title: 'Custom Domain', icon: '🌐' },
  { id: 'payment', title: 'Payment Gateways', icon: '💳' },
  { id: 'subscription', title: 'Subscription', icon: '📋' },
  { id: 'theme', title: 'Theme', icon: '🎨' },
  { id: 'team', title: 'Team', icon: '👥' },
  { id: 'api', title: 'API Keys', icon: '🔑' },
  { id: 'notifications', title: 'Notifications', icon: '🔔' },
];

export function mount(container: HTMLElement): void {
  const sectionsHtml = SETTINGS_SECTIONS.map(
    (section) => `
    <a href="#${section.id}" class="settings-nav-item" data-section="${section.id}">
      <span>${section.icon}</span>
      <span>${section.title}</span>
    </a>
  `
  ).join('');

  container.innerHTML = `
    <div class="settings-app">
      <div class="settings-header">
        <h2>Settings</h2>
      </div>
      <div class="settings-layout">
        <nav class="settings-nav">
          ${sectionsHtml}
        </nav>
        <div class="settings-content">
          <div class="settings-section" id="section-general">
            <h3>General Settings</h3>
            <form class="settings-form">
              <div class="form-group">
                <label>Store Name</label>
                <input type="text" placeholder="My Store" />
              </div>
              <div class="form-group">
                <label>Description</label>
                <textarea placeholder="Describe your store..."></textarea>
              </div>
              <div class="form-group">
                <label>Currency</label>
                <select>
                  <option value="SAR">SAR - Saudi Riyal</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </div>
              <button type="submit" class="btn-save">Save Changes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function unmount(): void {
  // Cleanup
}
