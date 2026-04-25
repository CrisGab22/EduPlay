import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { User } from '../types/User';
import { UserRole } from '../types/enums/UserRole';
import { Routes } from '../types/enums/Routes';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY = 'currentUser';

  private readonly _currentUser = signal<User | null>(this.loadFromStorage());
  readonly currentUser     = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  private readonly routePermissions: Record<string, UserRole[]> = {
    [Routes.Home]:      Object.values(UserRole),
    [Routes.About]:     Object.values(UserRole),
    [Routes.Dashboard]: [UserRole.Admin],
  };

  public login(username: string, password: string): boolean {
    const user = this.searchUserInDb(username, password);
    if (!user) return false;

    this._currentUser.set(user);
    this.saveToStorage(user);
    return true;
  }

  public logout(): void {
    this._currentUser.set(null);
    this.clearStorage();
  }

  public userCanAccessRoute(route: Routes): boolean {
    const user = this._currentUser();
    if (!user) return false;

    const allowedRoles = this.routePermissions[route];
    return !!allowedRoles && allowedRoles.includes(user.role);
  }

  private searchUserInDb(username: string, password: string): User | undefined {
    const MOCK_USERS: User[] = [
      { id: 1, username: 'admin',   password: 'admin',   email: 'admin@example.com',   role: UserRole.Admin },
      { id: 2, username: 'student', password: 'student', email: 'student@example.com', role: UserRole.Student },
      { id: 3, username: 'parent',  password: 'parent',  email: 'parent@example.com',  role: UserRole.Parent },
    ];

    return MOCK_USERS.find(u => u.username === username && u.password === password);
  }

  private loadFromStorage(): User | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }

  private saveToStorage(user: User): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  }

  private clearStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.removeItem(this.STORAGE_KEY);
  }
}