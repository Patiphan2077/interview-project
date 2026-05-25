import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-it023-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrapper">
      <div class="card">
        <div class="form-id">Form IT 02-3</div>

        <div class="welcome-section">
          <div class="avatar">{{ initial }}</div>
          <h2>ยินดีต้อนรับ</h2>
          <p class="username">{{ username }}</p>
        </div>

        <div class="info-section">
          <div class="info-item">
            <span class="info-label">ชื่อผู้ใช้งาน</span>
            <span class="info-value">{{ username }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">สถานะ</span>
            <span class="info-value status-active">● เข้าสู่ระบบแล้ว</span>
          </div>
          <div class="info-item">
            <span class="info-label">Authentication</span>
            <span class="info-value token-badge">JWT Token</span>
          </div>
        </div>

        <button class="btn btn-logout" (click)="logout()">
          ออกจากระบบ
        </button>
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
      max-width: 400px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
      text-align: center;
    }
    .form-id {
      font-size: 11px;
      color: #bbb;
      font-family: monospace;
      margin-bottom: 24px;
    }
    .welcome-section { margin-bottom: 28px; }
    .avatar {
      width: 72px;
      height: 72px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 30px;
      font-weight: 700;
      color: white;
      margin-bottom: 14px;
      text-transform: uppercase;
    }
    h2 {
      margin: 0 0 6px;
      font-size: 22px;
      font-weight: 700;
      color: #1a1a2e;
    }
    .username {
      margin: 0;
      font-size: 16px;
      color: #667eea;
      font-weight: 600;
    }
    .info-section {
      background: #f8f9ff;
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 24px;
      text-align: left;
    }
    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #eee;
    }
    .info-item:last-child { border-bottom: none; }
    .info-label { font-size: 13px; color: #888; }
    .info-value { font-size: 13px; font-weight: 600; color: #333; }
    .status-active { color: #43a047; }
    .token-badge {
      background: #e8eaff;
      color: #667eea;
      padding: 2px 10px;
      border-radius: 20px;
      font-size: 12px;
    }
    .btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-logout {
      background: #fff0f0;
      color: #e53935;
      border: 1.5px solid #ffcdd2;
    }
    .btn-logout:hover {
      background: #e53935;
      color: white;
    }
  `]
})
export class It023DashboardComponent implements OnInit {
  username = '';
  initial = '';

  private auth = inject(AuthService);

  ngOnInit(): void {
    this.username = this.auth.getUsername() ?? 'User';
    this.initial = this.username.charAt(0).toUpperCase();
  }

  logout(): void {
    this.auth.logout();
  }
}
