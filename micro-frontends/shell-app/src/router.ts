/**
 * Simple client-side router for the shell application.
 * Uses the History API for navigation.
 */

type RouteHandler = () => void;

export class Router {
  private routes: Map<string, RouteHandler> = new Map();

  register(path: string, handler: RouteHandler): void {
    this.routes.set(path, handler);
  }

  navigate(path: string): void {
    window.history.pushState({}, '', path);
    this.resolve();
  }

  start(): void {
    // Handle browser back/forward
    window.addEventListener('popstate', () => this.resolve());

    // Handle link clicks
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[data-route]');
      if (anchor) {
        e.preventDefault();
        const path = anchor.getAttribute('href');
        if (path) this.navigate(path);
      }
    });

    // Resolve current route
    this.resolve();
  }

  private resolve(): void {
    const path = window.location.pathname;

    // Exact match
    const handler = this.routes.get(path);
    if (handler) {
      handler();
      return;
    }

    // Prefix match (for nested routes)
    for (const [routePath, routeHandler] of this.routes) {
      if (path.startsWith(routePath) && routePath !== '/') {
        routeHandler();
        return;
      }
    }

    // Fallback to root
    const rootHandler = this.routes.get('/');
    if (rootHandler) rootHandler();
  }
}
