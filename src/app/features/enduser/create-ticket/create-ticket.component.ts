import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzCardModule,
    NzIconModule,
    NzGridModule,
    NzUploadModule
  ],
  templateUrl: './create-ticket.component.html',
  styleUrl: './create-ticket.component.scss'
})
export class CreateTicketComponent {
  private fb = inject(FormBuilder);
  private ticketService = inject(TicketService);
  private router = inject(Router);
  private msg = inject(NzMessageService);

  ticketForm = this.fb.group({
    title: ['', [Validators.required]],
    category: ['Bug', [Validators.required]], // Keeping category functionality even if not in design, but maybe user wants it removed? Design didn't show it. I will keep it hidden/default or minimal to respect "similar to this". I'll remove it from UI to match design strictly but keep form control to not break logic if backend needs it.
    priority: ['Medium', [Validators.required]],
    description: ['', [Validators.required]]
  });

  isSubmitting = false;

  submitForm(): void {
    if (this.ticketForm.valid) {
      this.isSubmitting = true;
      const formValue = this.ticketForm.value as any;

      this.ticketService.createTicket(formValue).subscribe({
        next: () => {
          this.msg.success('Ticket created successfully');
          this.router.navigate(['/enduser/my-tickets']);
        },
        error: () => {
          this.msg.error('Failed to create ticket');
          this.isSubmitting = false;
        }
      });
    } else {
      Object.values(this.ticketForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  resetForm(): void {
    this.ticketForm.reset({
      category: 'Bug',
      priority: 'Medium'
    });
  }
}
