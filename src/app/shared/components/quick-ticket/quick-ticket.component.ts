import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzUploadModule, NzUploadFile } from 'ng-zorro-antd/upload';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-quick-ticket',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzUploadModule,
    NzIconModule,
    NzToolTipModule,
    NzGridModule
  ],
  templateUrl: './quick-ticket.component.html',
  styleUrl: './quick-ticket.component.scss'
})
export class QuickTicketComponent {
  private fb = inject(FormBuilder);
  private modal = inject(NzModalRef);
  private ticketService = inject(TicketService);
  private msg = inject(NzMessageService);

  validateForm = this.fb.group({
    title: ['', [Validators.required]],
    priority: ['Medium', [Validators.required]],
    description: ['', [Validators.required]],
    category: ['Request'] // Default
  });

  isSubmitting = false;
  fileList: NzUploadFile[] = [];

  beforeUpload = (file: NzUploadFile): boolean => {
    this.fileList = this.fileList.concat(file);
    return false; // Prevent auto upload, we are mocking
  };

  submitForm(): void {
    if (this.validateForm.valid) {
      this.isSubmitting = true;
      const formValue = this.validateForm.value as any;
      console.log('Uploading files:', this.fileList);
      this.ticketService.createTicket(formValue).subscribe({
        next: (ticket) => {
          this.msg.success(`Ticket #${ticket.id} created successfully!`);
          this.modal.destroy(true);
        },
        error: () => {
          this.msg.error('Failed to create ticket');
          this.isSubmitting = false;
        }
      });
    } else {
      Object.values(this.validateForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  resetForm(): void {
    this.validateForm.reset({
      priority: 'Medium',
      category: 'Request'
    });
    this.fileList = [];
  }

  destroyModal(): void {
    this.modal.destroy();
  }
}
