# interview-question-No2

Full-stack web application with member registration and authentication.

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Backend  | C# / ASP.NET Core 11     |
| Frontend | Angular 18 (Standalone) |
| Database | SQLite (via EF Core)    |
| Auth     | JWT Bearer Token        |
| Security | BCrypt password hashing |

---

## Features

| Page        | Form ID   | Description                                      |
|-------------|-----------|--------------------------------------------------|
| Home        | IT 02-1   | Login form + Register button                     |
| Register    | IT 02-2   | Username / Password / Confirm Password with validation |
| Dashboard   | IT 02-3   | Welcome page showing logged-in username          |

---

## Project Structure

```
.
├── backend/                    # ASP.NET Core 11 API
│   ├── Controllers/
│   │   └── AuthController.cs   # POST /api/auth/register, /login, GET /me
│   ├── Data/
│   │   └── AppDbContext.cs      # EF Core DbContext (SQLite)
│   ├── Models/
│   │   ├── User.cs              # User entity
│   │   └── Dtos.cs              # Request/Response DTOs
│   ├── Services/
│   │   └── JwtService.cs        # JWT generation
│   ├── Program.cs               # App configuration + startup
│   └── appsettings.json
│
└── frontend/                   # Angular 18 SPA
    └── src/app/
        ├── core/
        │   ├── services/auth.service.ts       # API calls + token storage
        │   ├── interceptors/auth.interceptor.ts  # Attach Bearer token
        │   └── guards/auth.guard.ts            # Protect /dashboard
        └── pages/
            ├── it02-1-home/         # Login page
            ├── it02-2-register/     # Register page
            └── it02-3-dashboard/    # Dashboard page
```

---

## Getting Started

### Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/) and npm
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`

---

### Backend

```bash
cd backend
dotnet restore
dotnet run
# API runs on http://localhost:5000
```

The SQLite database (`example.db`) is auto-created on first run.

### Frontend

```bash
cd frontend
npm install
ng serve
# App runs on http://localhost:4200
```

---

## API Endpoints

| Method | Endpoint              | Auth     | Description             |
|--------|-----------------------|----------|-------------------------|
| POST   | /api/auth/register    | None     | Register new user       |
| POST   | /api/auth/login       | None     | Login, returns JWT      |
| GET    | /api/auth/me          | Required | Get current user info   |

### Register Request
```json
{
  "username": "john",
  "password": "secret123",
  "confirmPassword": "secret123"
}
```

### Login Response
```json
{
  "token": "<JWT>",
  "username": "john"
}
```

---

## Database Schema

```sql
CREATE TABLE Users (
  Id           INTEGER PRIMARY KEY AUTOINCREMENT,
  Username     TEXT    NOT NULL UNIQUE,
  PasswordHash TEXT    NOT NULL,
  CreatedAt    TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

> Passwords are stored as BCrypt hashes — never in plain text.

---

## Security Notes

- Passwords hashed with **BCrypt** (work factor 11)
- JWT tokens are signed with **HMAC-SHA256**
- Tokens expire after **60 minutes**
- Protected routes use Angular `authGuard` + `[Authorize]` on API
- CORS restricted to `http://localhost:4200` (development)
