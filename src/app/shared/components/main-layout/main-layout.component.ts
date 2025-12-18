import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip'; // Ensure tooltip
import { AuthService } from '../../../core/auth/auth.service';
import { QuickTicketComponent } from '../quick-ticket/quick-ticket.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    NzLayoutModule,
    NzMenuModule,
    NzIconModule,
    NzAvatarModule,
    NzDropDownModule,
    NzButtonModule,
    NzModalModule,
    NzToolTipModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  authService = inject(AuthService);
  modalService = inject(NzModalService);
  currentUser = this.authService.currentUser;

  isCollapsed = signal(false);
  isEndUser = computed(() => this.currentUser()?.role === 'ENDUSER');

  toggleCollapsed() {
    this.isCollapsed.update(v => !v);
  }

  logout() {
    this.authService.logout();
  }

  openQuickTicket() {
    this.modalService.create({
      nzTitle: undefined,
      nzContent: QuickTicketComponent,
      nzFooter: null,
      nzWidth: 600
    });
  }
}
