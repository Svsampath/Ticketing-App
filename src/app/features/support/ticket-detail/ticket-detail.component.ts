import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzCommentModule } from 'ng-zorro-antd/comment';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFormModule } from 'ng-zorro-antd/form'; // Added

import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/auth/auth.service';
import { Ticket, TicketStatus, TicketPriority } from '../../../shared/models/models';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzDescriptionsModule,
    NzTagModule,
    NzSelectModule,
    NzButtonModule,
    NzInputModule,
    NzListModule,
    NzCommentModule,
    NzAvatarModule,
    NzCheckboxModule,
    NzCardModule,
    NzFormModule // Added
  ],
  templateUrl: './ticket-detail.component.html',
  styleUrl: './ticket-detail.component.scss'
})
export class TicketDetailComponent implements OnInit {
  ticketService = inject(TicketService);
  authService = inject(AuthService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  msg = inject(NzMessageService);

  ticket?: Ticket;
  displayComments: any[] = [];

  newComment = '';
  isInternal = false;
  submittingComment = false;

  currentStatus: TicketStatus = 'OPEN';
  currentPriority: TicketPriority = 'Low';

  get isSupport() {
    return this.authService.hasRole('SUPPUSER');
  }

  get canComment() {
    if (this.ticket?.status === 'RESOLVED') return false;
    return true;
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadTicket(id);
    });
  }

  loadTicket(id: number) {
    this.ticketService.getTicketById(id).subscribe(t => {
      if (!t) {
        this.msg.error('Ticket not found');
        this.goBack();
        return;
      }
      this.ticket = t;
      this.currentStatus = t.status;
      this.currentPriority = t.priority; // Reflect current
      this.filterComments();
    });
  }

  filterComments() {
    if (!this.ticket) return;
    if (this.isSupport) {
      this.displayComments = this.ticket.comments;
    } else {
      this.displayComments = this.ticket.comments.filter(c => !c.isInternal);
    }
  }

  submitComment() {
    if (!this.ticket) return;
    this.submittingComment = true;

    this.ticketService.addComment(this.ticket.id, this.newComment, this.isInternal).subscribe(updated => {
      this.ticket = updated;
      this.newComment = '';
      this.isInternal = false;
      this.filterComments();
      this.submittingComment = false;
      this.msg.success('Comment added');
    });
  }

  updateStatus() {
    if (!this.ticket || !this.isSupport) return;

    this.ticketService.updateStatus(this.ticket.id, this.currentStatus).subscribe(updated => {
      this.ticket = updated;
      this.msg.success(`Status updated to ${this.currentStatus}`);
    });
  }

  goBack() {
    if (this.isSupport) {
      this.router.navigate(['/support/dashboard']); // or inbox
    } else {
      this.router.navigate(['/enduser/my-tickets']);
    }
  }

  getStatusColor(status: string | undefined): string {
    // Reuse util logic
    switch (status) {
      case 'OPEN': return 'blue';
      case 'IN_PROGRESS': return 'geekblue';
      case 'RESOLVED': return 'success';
      default: return 'default';
    }
  }

  getPriorityColor(priority: string | undefined): string {
    switch (priority) {
      case 'High': return 'red';
      case 'Medium': return 'orange';
      case 'Low': return 'green';
      default: return 'default';
    }
  }
}
