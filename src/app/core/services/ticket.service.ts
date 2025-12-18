import { Injectable, signal } from '@angular/core';
import { Ticket, TicketCategory, TicketPriority, TicketStatus } from '../../shared/models/models';
import { AuthService } from '../auth/auth.service';
import { delay, Observable, of, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class TicketService {
    private tickets = signal<Ticket[]>([]); // In-memory store
    private idCounter = 1;

    constructor(private authService: AuthService) {
        this.loadInitialData();
    }

    getTickets(): Observable<Ticket[]> {
        return of(this.tickets()).pipe(delay(500)); // Simulate API delay
    }

    getTicketById(id: number): Observable<Ticket | undefined> {
        const ticket = this.tickets().find(t => t.id === id);
        return of(ticket).pipe(delay(500));
    }

    createTicket(ticketProto: Pick<Ticket, 'title' | 'description' | 'category' | 'priority'>): Observable<Ticket> {
        const currentUser = this.authService.currentUser();
        if (!currentUser) throw new Error('User not logged in');

        const newTicket: Ticket = {
            ...ticketProto,
            id: this.idCounter++,
            status: 'OPEN',
            creatorId: currentUser.id,
            creatorName: currentUser.fullName,
            createdAt: new Date(),
            updatedAt: new Date(),
            comments: []
        };

        this.tickets.update(current => [newTicket, ...current]);
        return of(newTicket).pipe(delay(500));
    }

    // Support only
    assignTicket(ticketId: number): Observable<Ticket> {
        const currentUser = this.authService.currentUser();
        if (!currentUser || currentUser.role !== 'SUPPUSER') throw new Error('Unauthorized');

        this.tickets.update(tickets => tickets.map(t => {
            if (t.id === ticketId) {
                return {
                    ...t,
                    status: 'IN_PROGRESS',
                    assignedToId: currentUser.id,
                    assignedToName: currentUser.fullName,
                    updatedAt: new Date()
                };
            }
            return t;
        }));

        const updated = this.tickets().find(t => t.id === ticketId)!;
        return of(updated).pipe(delay(300));
    }

    updateStatus(ticketId: number, status: TicketStatus): Observable<Ticket> {
        this.tickets.update(tickets => tickets.map(t => {
            if (t.id === ticketId) {
                return {
                    ...t,
                    status,
                    updatedAt: new Date()
                };
            }
            return t;
        }));
        const updated = this.tickets().find(t => t.id === ticketId)!;
        return of(updated).pipe(delay(300));
    }

    addComment(ticketId: number, content: string, isInternal: boolean = false): Observable<Ticket> {
        const currentUser = this.authService.currentUser();
        if (!currentUser) throw new Error('User not logged in');

        this.tickets.update(tickets => tickets.map(t => {
            if (t.id === ticketId) {
                const newComment = {
                    id: Date.now(),
                    authorId: currentUser.id,
                    authorName: currentUser.fullName,
                    content,
                    createdAt: new Date(),
                    isInternal
                };
                return {
                    ...t,
                    comments: [...t.comments, newComment],
                    updatedAt: new Date()
                };
            }
            return t;
        }));

        const updated = this.tickets().find(t => t.id === ticketId)!;
        return of(updated).pipe(delay(300));
    }

    // Mock initial data
    private loadInitialData() {
        const mockTickets: Ticket[] = [
            {
                id: 101,
                title: 'Login page throwing 500 error',
                description: 'When I try to login with valid credentials, I see a server error.',
                category: 'Bug',
                priority: 'High',
                status: 'OPEN',
                creatorId: 1,
                creatorName: 'Alice Enduser',
                createdAt: new Date(Date.now() - 86400000), // 1 day ago
                updatedAt: new Date(Date.now() - 86400000),
                comments: []
            },
            {
                id: 102,
                title: 'Need access to new VPN',
                description: 'Please grant access to the Singapore VPN node.',
                category: 'Request',
                priority: 'Medium',
                status: 'IN_PROGRESS',
                creatorId: 1,
                creatorName: 'Alice Enduser',
                assignedToId: 2,
                assignedToName: 'Bob Support',
                createdAt: new Date(Date.now() - 172800000), // 2 days ago
                updatedAt: new Date(Date.now() - 3600000),
                comments: [
                    { id: 1, authorId: 2, authorName: 'Bob Support', content: 'Working on it.', createdAt: new Date(Date.now() - 3600000), isInternal: false }
                ]
            }
        ];
        this.tickets.set(mockTickets);
        this.idCounter = 103;
    }
}
