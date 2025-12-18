import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserRole } from '../../shared/models/models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // Mock Users
    private readonly USERS: User[] = [
        { id: 1, username: 'user', role: 'ENDUSER', fullName: 'Alice Enduser', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
        { id: 2, username: 'support', role: 'SUPPUSER', fullName: 'Bob Support', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' }
    ];

    currentUser = signal<User | null>(this.getFromStorage());

    constructor(private router: Router) { }

    login(role: UserRole): void {
        const user = this.USERS.find(u => u.role === role);
        if (user) {
            this.currentUser.set(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.redirectBasedOnRole(user.role);
        }
    }

    logout(): void {
        this.currentUser.set(null);
        localStorage.removeItem('currentUser');
        this.router.navigate(['/login']);
    }

    hasRole(role: UserRole): boolean {
        return this.currentUser()?.role === role;
    }

    private redirectBasedOnRole(role: UserRole): void {
        if (role === 'ENDUSER') {
            this.router.navigate(['/enduser/my-tickets']);
        } else {
            this.router.navigate(['/support/dashboard']);
        }
    }

    private getFromStorage(): User | null {
        const stored = localStorage.getItem('currentUser');
        return stored ? JSON.parse(stored) : null;
    }
}
