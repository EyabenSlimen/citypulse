export type UserRole = 'user' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
district?: string;
birthDate?: string;
notifs?: { alerts: boolean; events: boolean; shops: boolean };
}
