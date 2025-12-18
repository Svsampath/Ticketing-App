import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../shared/models/models';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NzTableModule,
    NzTagModule,
    NzButtonModule,
    NzInputModule,
    NzIconModule,
    NzSelectModule,
    FormsModule
  ],
  templateUrl: './ticket-list.component.html',
  styleUrl: './ticket-list.component.scss'
})
export class TicketListComponent implements OnInit {
  ticketService = inject(TicketService);

  allTickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  loading = true;

  searchQuery = '';
  statusFilter = '';
  priorityFilter = '';

  ngOnInit() {
    this.loading = true;
    this.ticketService.getTickets().subscribe(tickets => {
      this.allTickets = tickets;
      this.applyFilters();
      this.loading = false;
    });
  }

  applyFilters() {
    this.filteredTickets = this.allTickets.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = this.statusFilter ? t.status === this.statusFilter : true;
      const matchesPriority = this.priorityFilter ? t.priority === this.priorityFilter : true;
      return matchesSearch && matchesStatus && matchesPriority;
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
