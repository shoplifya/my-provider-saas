/**
 * Shell Application - Main Entry Point
 *
 * The shell app is the host application that:
 * 1. Manages routing between micro-frontends
 * 2. Handles authentication state
 * 3. Provides shared layout (header, sidebar, footer)
 * 4. Loads micro-frontend apps dynamically
 *
 * Architecture:
 * - Each micro-frontend is loaded as a separate bundle
 * - Communication between apps via CustomEvents
 * - Shared state via a simple store
 */

import { Router } from './router';
import { AuthManager } from './auth';
import { renderHeader } from './components/header';
import { renderSidebar } from './components/sidebar';

// ============================================
// App Configuration
// ============================================
interface AppConfig {
  name: string;
  path: string;
  bundle: string;
  mountPoint: string;
  requiresAuth: boolean;
}

const MICRO_FRONTENDS: AppConfig[] = [
  {
    name: 'dashboard',
    path: '/dashboard',
    bundle: '/apps/dashboard/main.js',
    mountPoint: 'shell-content',
    requiresAuth: true,
  },
  {
    name: 'store-builder',
    path: '/store',
    bundle: '/apps/store-builder/main.js',
    mountPoint: 'shell-content',
    requiresAuth: true,
  },
  {
    name: 'analytics',
    path: '/analytics',
    bundle: '/apps/analytics/main.js',
    mountPoint: 'shell-content',
    requiresAuth: true,
  },
  {
    name: 'settings',
    path: '/settings',
    bundle: '/apps/settings/main.js',
    mountPoint: 'shell-content',
    requiresAuth: true,
  },
];

// ============================================
// Shell Application
// ============================================
class ShellApp {
  private router: Router;
  private auth: AuthManager;
  private currentApp: string | null = null;

  constructor() {
    this.router = new Router();
    this.auth = new AuthManager();
    this.init();
  }

  private async init(): Promise<void> {
    // Render shell layout
    renderHeader(document.getElementById('shell-header')!);
    renderSidebar(document.getElementById('shell-sidebar')!);

    // Register routes
    MICRO_FRONTENDS.forEach((app) => {
      this.router.register(app.path, () => this.loadApp(app));
    });

    // Default route
    this.router.register('/', () => {
      if (this.auth.isAuthenticated()) {
        this.router.navigate('/dashboard');
      } else {
        this.showLoginPage();
      }
    });

    // Start router
    this.router.start();

    // Listen for navigation events from micro-frontends
    window.addEventListener('shell:navigate', ((event: CustomEvent) => {
      this.router.navigate(event.detail.path);
    }) as EventListener);

    console.log('[Shell] Application initialized');
  }

  private async loadApp(config: AppConfig): Promise<void> {
    if (config.requiresAuth && !this.auth.isAuthenticated()) {
      this.router.navigate('/login');
      return;
    }

    // Unmount current app
    if (this.currentApp) {
      window.dispatchEvent(
        new CustomEvent('shell:unmount', { detail: { app: this.currentApp } })
      );
    }

    const container = document.getElementById(config.mountPoint);
    if (!container) return;

    // Show loading state
    container.innerHTML = `
      <div class="loading-container">
        <div class="loading-spinner"></div>
        <p>Loading ${config.name}...</p>
      </div>
    `;

    try {
      // Dynamic import of micro-frontend bundle
      // In production, this would load the actual micro-frontend module
      container.innerHTML = `
        <div class="app-container" data-app="${config.name}">
          <h2>${config.name.charAt(0).toUpperCase() + config.name.slice(1)}</h2>
          <p>Micro-frontend app loaded successfully.</p>
          <p>This is a placeholder. In production, the actual ${config.name} app bundle would be loaded here.</p>
        </div>
      `;

      this.currentApp = config.name;
      console.log(`[Shell] Loaded app: ${config.name}`);
    } catch (error) {
      container.innerHTML = `
        <div class="error-container">
          <h2>Error Loading Application</h2>
          <p>Failed to load ${config.name}. Please try again.</p>
        </div>
      `;
      console.error(`[Shell] Failed to load app: ${config.name}`, error);
    }
  }

  private showLoginPage(): void {
    const container = document.getElementById('shell-content');
    if (!container) return;

    container.innerHTML = `
      <div class="login-container">
        <div class="login-card">
          <h1>Provider SaaS</h1>
          <p>Sign in to your dashboard</p>
          <form id="login-form">
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Sign In</button>
          </form>
        </div>
      </div>
    `;
  }
}

// Bootstrap
new ShellApp();
