import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-it022-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="card">
        <div class="header">
          <button class="back-btn" routerLink="/">← กลับ</button>
          <h2>สมัครสมาชิก</h2>
          <p class="form-label-id">Form IT 02-2</p>
        </div>

        <form (ngSubmit)="onRegister()" #regForm="ngForm" *ngIf="!success">
          <div class="form-group">
            <label for="username">Username <span class="required">*</span></label>
            <input
              id="username"
              type="text"
              name="username"
              [(ngModel)]="username"
              required
              placeholder="ชื่อผู้ใช้งาน"
              autocomplete="username"
            />
          </div>

          <div class="form-group">
            <label for="password">Password <span class="required">*</span></label>
            <div class="password-wrapper">
              <input
                id="password"
                [type]="showPassword ? 'text' : 'password'"
                name="password"
                [(ngModel)]="password"
                required
                minlength="6"
                placeholder="รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)"
                autocomplete="new-password"
              />
              <button type="button" class="toggle-pw" (click)="showPassword = !showPassword">
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
            <div class="strength-bar" *ngIf="password">
              <div class="strength-fill" [class]="strengthClass" [style.width]="strengthWidth"></div>
            </div>
            <small class="strength-label" *ngIf="password" [class]="strengthClass">{{ strengthLabel }}</small>
          </div>

          <div class="form-group">
            <label for="confirmPassword">Confirm Password <span class="required">*</span></label>
            <div class="password-wrapper">
              <input
                id="confirmPassword"
                [type]="showConfirm ? 'text' : 'password'"
                name="confirmPassword"
                [(ngModel)]="confirmPassword"
                required
                placeholder="ยืนยันรหัสผ่าน"
                autocomplete="new-password"
              />
              <button type="button" class="toggle-pw" (click)="showConfirm = !showConfirm">
                {{ showConfirm ? '🙈' : '👁️' }}
              </button>
            </div>
            <div class="match-indicator" *ngIf="confirmPassword">
              <span *ngIf="password === confirmPassword" class="match">✓ รหัสผ่านตรงกัน</span>
              <span *ngIf="password !== confirmPassword" class="no-match">✗ รหัสผ่านไม่ตรงกัน</span>
            </div>
          </div>

          <div class="error-msg" *ngIf="errorMessage">{{ errorMessage }}</div>

          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="loading || (!!confirmPassword && password !== confirmPassword)"
          >
            {{ loading ? 'กำลังสมัครสมาชิก...' : 'สมัครสมาชิก' }}
          </button>
        </form>

        <!-- Success state -->
        <div class="success-state" *ngIf="success">
          <div class="success-icon">✓</div>
          <h3>สมัครสมาชิกสำเร็จ!</h3>
          <p>กำลังกลับสู่หน้าหลัก...</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }
    .card {
      background: white;
      border-radius: 16px;
      padding: 40px;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    }
    .header {
      margin-bottom: 28px;
    }
    .back-btn {
      background: none;
      border: none;
      color: #667eea;
      cursor: pointer;
      font-size: 13px;
      padding: 0;
      margin-bottom: 10px;
      font-weight: 600;
    }
    .back-btn:hover { text-decoration: underline; }
    h2 {
      margin: 0 0 4px;
      font-size: 24px;
      font-weight: 700;
      color: #1a1a2e;
    }
    .form-label-id {
      margin: 0;
      font-size: 12px;
      color: #aaa;
      font-family: monospace;
    }
    .form-group { margin-bottom: 18px; }
    label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #444;
    }
    .required { color: #e53935; }
    input {
      width: 100%;
      padding: 10px 14px;
      border: 1.5px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }
    input:focus { outline: none; border-color: #667eea; }
    .password-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }
    .password-wrapper input { padding-right: 44px; }
    .toggle-pw {
      position: absolute;
      right: 10px;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 16px;
      padding: 0;
    }
    .strength-bar {
      height: 4px;
      background: #eee;
      border-radius: 2px;
      margin-top: 6px;
      overflow: hidden;
    }
    .strength-fill {
      height: 100%;
      border-radius: 2px;
      transition: width 0.3s, background 0.3s;
    }
    .strength-fill.weak { background: #e53935; }
    .strength-fill.medium { background: #fb8c00; }
    .strength-fill.strong { background: #43a047; }
    .strength-label { font-size: 11px; margin-top: 2px; display: block; }
    .strength-label.weak { color: #e53935; }
    .strength-label.medium { color: #fb8c00; }
    .strength-label.strong { color: #43a047; }
    .match-indicator { margin-top: 6px; font-size: 12px; }
    .match { color: #43a047; font-weight: 600; }
    .no-match { color: #e53935; font-weight: 600; }
    .error-msg {
      color: #e53935;
      font-size: 13px;
      margin-bottom: 12px;
      padding: 8px 12px;
      background: #fde8e8;
      border-radius: 6px;
    }
    .btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }
    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 15px rgba(102,126,234,0.5);
    }
    .success-state {
      text-align: center;
      padding: 20px 0;
    }
    .success-icon {
      width: 64px;
      height: 64px;
      background: #e8f5e9;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      color: #43a047;
      margin-bottom: 16px;
    }
    .success-state h3 {
      color: #1a1a2e;
      margin: 0 0 8px;
    }
    .success-state p { color: #888; font-size: 14px; }
  `]
})
export class It022RegisterComponent {
  username = '';
  password = '';
  confirmPassword = '';
  showPassword = false;
  showConfirm = false;
  loading = false;
  errorMessage = '';
  success = false;

  private auth = inject(AuthService);
  private router = inject(Router);

  get strengthClass(): string {
    const len = this.password.length;
    if (len < 6) return 'weak';
    if (len < 10) return 'medium';
    return 'strong';
  }

  get strengthWidth(): string {
    const len = this.password.length;
    if (len < 6) return '33%';
    if (len < 10) return '66%';
    return '100%';
  }

  get strengthLabel(): string {
    const len = this.password.length;
    if (len < 6) return 'ความปลอดภัยต่ำ';
    if (len < 10) return 'ความปลอดภัยปานกลาง';
    return 'ความปลอดภัยสูง';
  }

  onRegister(): void {
    this.errorMessage = '';

    if (!this.username || !this.password || !this.confirmPassword) {
      this.errorMessage = 'กรุณากรอกข้อมูลให้ครบทุกช่อง';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Password และ Confirm Password ไม่ตรงกัน';
      return;
    }
    if (this.password.length < 6) {
      this.errorMessage = 'Password ต้องมีอย่างน้อย 6 ตัวอักษร';
      return;
    }

    this.loading = true;
    this.auth.register(this.username, this.password, this.confirmPassword).subscribe({
      next: () => {
        this.success = true;
        setTimeout(() => this.router.navigate(['/']), 1500);
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 409) {
          this.errorMessage = 'Username นี้ถูกใช้งานแล้ว';
        } else if (err.error?.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = 'เกิดข้อผิดพลาด กรุณาลองใหม่';
        }
      }
    });
  }
}
