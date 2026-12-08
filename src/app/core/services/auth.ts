import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { map, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private url = `${environment.apiUrl}/users`;

  readonly user = signal<User | null>(JSON.parse(localStorage.getItem('user') ?? 'null'));
  readonly isLoggedIn = computed(() => !!this.user());
  readonly isAdmin = computed(() => this.user()?.role === 'admin');

  login(email: string, password: string) {
    return this.http.get<User[]>(this.url, { params: { email, password } }).pipe(
      map((users) => users[0] ?? null),
      tap((u) => this.setUser(u)),
    );
  }

  register(data: Omit<User, 'id' | 'role'>) {
    return this.http
      .post<User>(this.url, { ...data, role: 'user' })
      .pipe(tap((u) => this.setUser(u)));
  }

  updateProfile(changes: Pick<User, 'name' | 'phone' | 'district' | 'birthDate' | 'notifs'>) {
    const current = this.user();
    if (!current?.id) return throwError(() => new Error('Aucun profil connecté'));

    return this.http.patch<User>(this.url + '/' + current.id, changes).pipe(
      tap((updated) => this.setUser({ ...current, ...updated })),
    );
  }
  logout() {
    this.setUser(null);
    this.router.navigateByUrl('/');
  }

  private setUser(u: User | null) {
    this.user.set(u);
    u ? localStorage.setItem('user', JSON.stringify(u)) : localStorage.removeItem('user');
  }
}