import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMessageService } from 'ng-zorro-antd/message';
import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../shared/models/models';

@Component({
  selector: 'app-support-inbox',
  standalone: true,
  imports: [CommonModule, NzTableModule, NzTagModule, NzButtonModule],
  templateUrl: './support-inbox.component.html',
  styleUrl: './support-inbox.component.scss'
})
export class SupportInboxComponent implements OnInit {
  ticketService = inject(TicketService);
  msg = inject(NzMessageService);
  tickets: Ticket[] = [];
  loading = true;

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.loading = true;
    this.ticketService.getTickets().subscribe(tickets => {
      // Show only OPEN and UNASSIGNED tickets
      this.tickets = tickets.filter(t => t.status === 'OPEN' && !t.assignedToId);
      this.loading = false;
    });
  }

  assignToMe(ticketId: number) {
    this.ticketService.assignTicket(ticketId).subscribe({
      next: () => {
        this.msg.success('Ticket assigned to you');
        this.loadTickets(); // Refresh list to remove assigned ticket
      },
      error: () => {
        this.msg.error('Failed to assign ticket');
      }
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
}
