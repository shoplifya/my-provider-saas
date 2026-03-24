/**
 * Authentication manager for the shell application.
 * Manages JWT tokens and user session state.
 */

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  tenantId: string;
}

export class AuthManager {
  private user: User | null = null;
  private token: string | null = null;

  constructor() {
    this.loadFromStorage();
  }

  isAuthenticated(): boolean {
    return this.token !== null && this.user !== null;
  }

  getUser(): User | null {
    return this.user;
  }

  getToken(): string | null {
    return this.token;
  }

  async login(email: string, password: string): Promise<boolean> {
    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) return false;

      const data = await response.json();
      this.token = data.data.accessToken;
      this.user = data.data.user;
      this.saveToStorage();

      window.dispatchEvent(new CustomEvent('auth:login', { detail: this.user }));
      return true;
    } catch {
      return false;
    }
  }

  logout(): void {
    this.token = null;
    this.user = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    window.dispatchEvent(new CustomEvent('auth:logout'));
  }

  private loadFromStorage(): void {
    this.token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('auth_user');
    if (userStr) {
      try {
        this.user = JSON.parse(userStr);
      } catch {
        this.user = null;
      }
    }
  }

  private saveToStorage(): void {
    if (this.token) localStorage.setItem('auth_token', this.token);
    if (this.user) localStorage.setItem('auth_user', JSON.stringify(this.user));
  }
}
