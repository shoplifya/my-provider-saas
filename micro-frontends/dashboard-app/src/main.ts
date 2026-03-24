/**
 * Dashboard Micro-Frontend
 *
 * Displays store-type-specific dashboard widgets:
 * - Fashion: Sales overview, top products, inventory alerts, style trends
 * - Restaurant: Daily orders, menu performance, table reservations
 * - Hospital: Appointments, patient queue, doctor schedule
 * - School: Enrollment stats, attendance, course schedule
 * - Booking: Upcoming bookings, availability, revenue chart
 * - Grocery: Daily sales, inventory levels, expiry alerts
 * - Electronics: Sales dashboard, warranty tracking, returns
 * - Pharmacy: Prescriptions, inventory alerts, expiry tracking
 * - Real Estate: Active listings, viewings, lead pipeline
 * - Custom: General-purpose dashboard
 */

interface DashboardWidget {
  id: string;
  title: string;
  type: 'stat' | 'chart' | 'list' | 'calendar';
  size: 'small' | 'medium' | 'large';
}

const STORE_WIDGETS: Record<string, DashboardWidget[]> = {
  fashion: [
    { id: 'sales', title: 'Sales Overview', type: 'chart', size: 'large' },
    { id: 'products', title: 'Top Products', type: 'list', size: 'medium' },
    { id: 'inventory', title: 'Inventory Alerts', type: 'list', size: 'medium' },
    { id: 'orders', title: 'Recent Orders', type: 'list', size: 'large' },
    { id: 'trends', title: 'Style Trends', type: 'chart', size: 'medium' },
  ],
  restaurant: [
    { id: 'daily_orders', title: 'Daily Orders', type: 'stat', size: 'small' },
    { id: 'menu', title: 'Menu Performance', type: 'chart', size: 'large' },
    { id: 'tables', title: 'Table Reservations', type: 'calendar', size: 'medium' },
    { id: 'delivery', title: 'Delivery Tracking', type: 'list', size: 'medium' },
  ],
  hospital: [
    { id: 'appointments', title: 'Appointments Today', type: 'stat', size: 'small' },
    { id: 'queue', title: 'Patient Queue', type: 'list', size: 'medium' },
    { id: 'doctors', title: 'Doctor Schedule', type: 'calendar', size: 'large' },
    { id: 'departments', title: 'Department Stats', type: 'chart', size: 'medium' },
  ],
  custom: [
    { id: 'sales', title: 'Sales Overview', type: 'chart', size: 'large' },
    { id: 'orders', title: 'Recent Orders', type: 'list', size: 'medium' },
    { id: 'customers', title: 'Customer Stats', type: 'stat', size: 'small' },
    { id: 'revenue', title: 'Revenue Chart', type: 'chart', size: 'medium' },
  ],
};

export function mount(container: HTMLElement, storeType: string = 'custom'): void {
  const widgets = STORE_WIDGETS[storeType] || STORE_WIDGETS['custom'];

  const widgetsHtml = widgets
    .map(
      (w) => `
    <div class="dashboard-widget widget-${w.size}" data-widget="${w.id}">
      <h3>${w.title}</h3>
      <div class="widget-content widget-type-${w.type}">
        <p class="placeholder">Widget content loads here</p>
      </div>
    </div>
  `
    )
    .join('');

  container.innerHTML = `
    <div class="dashboard">
      <div class="dashboard-header">
        <h2>Dashboard</h2>
        <span class="store-type-badge">${storeType}</span>
      </div>
      <div class="dashboard-grid">
        ${widgetsHtml}
      </div>
    </div>
  `;
}

export function unmount(): void {
  // Cleanup subscriptions, intervals, etc.
}
