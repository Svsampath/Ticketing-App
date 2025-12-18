import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { MainLayoutComponent } from './shared/components/main-layout/main-layout.component';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },

    // End User Routes
    {
        path: 'enduser',
        component: MainLayoutComponent,
        canActivate: [roleGuard('ENDUSER')],
        children: [
            { path: 'create-ticket', loadComponent: () => import('./features/enduser/create-ticket/create-ticket.component').then(m => m.CreateTicketComponent) },
            { path: 'my-tickets', loadComponent: () => import('./features/enduser/my-tickets/my-tickets.component').then(m => m.MyTicketsComponent) },
            { path: 'ticket/:id', loadComponent: () => import('./features/support/ticket-detail/ticket-detail.component').then(m => m.TicketDetailComponent) },
            { path: '', redirectTo: 'my-tickets', pathMatch: 'full' }
        ]
    },

    // Support Routes
    {
        path: 'support',
        component: MainLayoutComponent,
        canActivate: [roleGuard('SUPPUSER')],
        children: [
            { path: 'dashboard', loadComponent: () => import('./features/support/dashboard/dashboard.component').then(m => m.DashboardComponent) },
            { path: 'inbox', loadComponent: () => import('./features/support/inbox/support-inbox.component').then(m => m.SupportInboxComponent) },
            { path: 'tickets', loadComponent: () => import('./features/support/ticket-list/ticket-list.component').then(m => m.TicketListComponent) },
            { path: 'ticket/:id', loadComponent: () => import('./features/support/ticket-detail/ticket-detail.component').then(m => m.TicketDetailComponent) },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];
