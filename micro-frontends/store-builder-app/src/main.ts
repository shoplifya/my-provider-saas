/**
 * Store Builder Micro-Frontend
 *
 * Provides store creation and management:
 * - Store type selection wizard
 * - Product management (CRUD)
 * - Category management
 * - Order management
 * - Theme customization
 * - Store settings
 */

const STORE_TYPES = [
  { id: 'fashion', name: 'Fashion', icon: '👗', description: 'Clothing, shoes, accessories' },
  { id: 'restaurant', name: 'Restaurant', icon: '🍽️', description: 'Food ordering, menu management' },
  { id: 'hospital', name: 'Hospital', icon: '🏥', description: 'Appointments, patient management' },
  { id: 'school', name: 'School', icon: '🎓', description: 'Enrollment, courses, fees' },
  { id: 'booking', name: 'Booking', icon: '📅', description: 'Service booking, scheduling' },
  { id: 'grocery', name: 'Grocery', icon: '🛒', description: 'Grocery, daily essentials' },
  { id: 'electronics', name: 'Electronics', icon: '💻', description: 'Gadgets, devices, tech' },
  { id: 'pharmacy', name: 'Pharmacy', icon: '💊', description: 'Medicines, health products' },
  { id: 'real_estate', name: 'Real Estate', icon: '🏠', description: 'Property listings, rentals' },
  { id: 'custom', name: 'Custom', icon: '⚙️', description: 'Build your own store type' },
];

export function mount(container: HTMLElement): void {
  const storeTypesHtml = STORE_TYPES.map(
    (type) => `
    <div class="store-type-card" data-type="${type.id}">
      <span class="store-type-icon">${type.icon}</span>
      <h3>${type.name}</h3>
      <p>${type.description}</p>
      <button class="btn-select">Select</button>
    </div>
  `
  ).join('');

  container.innerHTML = `
    <div class="store-builder">
      <div class="builder-header">
        <h2>Create Your Store</h2>
        <p>Choose your store type to get started with a pre-configured dashboard and features.</p>
      </div>
      <div class="store-types-grid">
        ${storeTypesHtml}
      </div>
    </div>
  `;
}

export function unmount(): void {
  // Cleanup
}
