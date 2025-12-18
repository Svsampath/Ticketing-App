import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NzStatisticModule, NzCardModule, NzGridModule, NzIconModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  ticketService = inject(TicketService);
  stats = {
    total: 0,
    resolved: 0,
    pending: 0,
    highPriority: 0
  };

  ngOnInit() {
    this.ticketService.getTickets().subscribe(tickets => {
      this.stats.total = tickets.length;
      this.stats.resolved = tickets.filter(t => t.status === 'RESOLVED').length;
      this.stats.pending = tickets.filter(t => t.status !== 'RESOLVED').length;
      this.stats.highPriority = tickets.filter(t => t.priority === 'High' && t.status !== 'RESOLVED').length;
    });
  }
}
