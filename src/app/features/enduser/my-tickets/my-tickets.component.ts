import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../shared/models/models';
import { Observable } from 'rxjs'; // Fix observable not used if async pipe

@Component({
    selector: 'app-my-tickets',
    standalone: true,
    imports: [CommonModule, RouterLink, NzTableModule, NzTagModule, NzButtonModule, NzDividerModule],
    template: `
    <div class="page-header">
      <h1>My Tickets</h1>
    </div>
    
    <nz-table #basicTable [nzData]="tickets" [nzLoading]="loading">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Category</th>
          <th>Priority</th>
          <th>Status</th>
          <th>Created At</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let data of basicTable.data">
          <td>#{{ data.id }}</td>
          <td>{{ data.title }}</td>
          <td>{{ data.category }}</td>
          <td>
             <nz-tag [nzColor]="getPriorityColor(data.priority)">{{ data.priority }}</nz-tag>
          </td>
          <td>
             <nz-tag [nzColor]="getStatusColor(data.status)">{{ data.status }}</nz-tag>
          </td>
          <td>{{ data.createdAt | date:'short' }}</td>
          <td>
            <a [routerLink]="['/enduser/ticket', data.id]">View</a>
          </td>
        </tr>
      </tbody>
    </nz-table>
  `,
    styles: [`
    .page-header { margin-bottom: 24px; }
  `]
})
export class MyTicketsComponent implements OnInit {
    ticketService = inject(TicketService);
    tickets: Ticket[] = [];
    loading = true;

    ngOnInit() {
        this.loadTickets();
    }

    loadTickets() {
        this.loading = true;
        this.ticketService.getTickets().subscribe(tickets => {
            // Filter for current user (handled in service or here? Mock service returns all, so I should filter here if service doesn't)
            // The service is mock, let's filter here for safety or update service.
            // The mock service currently returns all. I should probably filter by creatorId.
            const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
            this.tickets = tickets.filter(t => t.creatorId === currentUser.id);
            this.loading = false;
        });
    }

    getPriorityColor(priority: string): string {
        switch (priority) {
            case 'High': return 'red';
            case 'Medium': return 'orange';
            case 'Low': return 'green';
            default: return 'default';
        }
    }

    getStatusColor(status: string): string {
        switch (status) {
            case 'OPEN': return 'blue';
            case 'IN_PROGRESS': return 'geekblue';
            case 'RESOLVED': return 'success';
            default: return 'default';
        }
    }
}
