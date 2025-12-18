import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, NzCardModule, NzButtonModule, NzFormModule, NzInputModule, NzIconModule],
    template: `
    <div class="login-container">
      <nz-card [nzBordered]="false" class="login-card">
        <div class="logo">
           <h1>Ticketing System</h1>
           <p>Enterprise Support Portal</p>
        </div>
        
        <div class="actions">
          <button nz-button nzType="primary" nzSize="large" nzBlock (click)="loginAsUser()">
            <span nz-icon nzType="user"></span> Login as End User
          </button>
          
          <button nz-button nzType="default" nzSize="large" nzBlock (click)="loginAsSupport()">
             <span nz-icon nzType="customer-service"></span> Login as Support Team
          </button>
        </div>

        <div class="footer">
          <p class="text-secondary">Demo Mode: No password required</p>
        </div>
      </nz-card>
    </div>
  `,
    styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: #f0f2f5;
      background-image: url('https://gw.alipayobjects.com/zos/rmsportal/TVYTbAXWheQpRcWDaDMu.svg');
      background-repeat: no-repeat;
      background-position: center 110px;
      background-size: 100%;
    }
    .login-card {
      width: 100%;
      max-width: 400px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      border-radius: 8px;
    }
    .logo {
      text-align: center;
      margin-bottom: 40px;
      h1 { font-size: 24px; font-weight: 600; margin-bottom: 8px; }
      p { color: rgba(0,0,0,0.45); }
    }
    .actions {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .footer {
      margin-top: 24px;
      text-align: center;
      color: rgba(0,0,0,0.45);
      font-size: 12px;
    }
  `]
})
export class LoginComponent {
    authService = inject(AuthService);

    loginAsUser() {
        this.authService.login('ENDUSER');
    }

    loginAsSupport() {
        this.authService.login('SUPPUSER');
    }
}
