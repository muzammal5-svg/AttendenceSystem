# AttendPro - Attendance Management System

A simple attendance tracking system for managing employee attendance. Built with Laravel backend and React frontend.

## Features

- **Employees**: Add and manage staff records
- **Attendance**: Track daily check-in/check-out times
- **Dashboard**: View stats and charts
- **Reports**: Generate attendance reports
- **Authentication**: Secure login/signup system

## Tech Stack

**Backend**
- PHP 8.2
- Laravel 12
- mysql database
- Sanctum authentication

**Frontend**
- React 18 + TypeScript
- Vite build tool
- Tailwind CSS
- shadcn/ui components

## Setup Instructions

### Backend Setup

1. **Go to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   composer install
   ```

3. **Setup environment**
   ```bash
   copy .env.example .env
   php artisan key:generate
   ```

4. **Run migrations**
   ```bash
   php artisan migrate
   ```

5. **Start server**
   ```bash
   php artisan serve
   ```
   Backend runs on `http://localhost:8000`

### Frontend Setup

1. **Go to frontend folder**
   ```bash
   cd Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:8080`

## Application Pages

- **Dashboard** - Overview and stats
- **Employees** - Staff management
- **Attendance** - Daily attendance tracking
- **Reports** - Attendance reports
- **Settings** - System configuration
- **Auth** - Login and signup

## Database

Uses mysql database located at `backend/database/database.sqlite`.

**Users table includes:**
- name, email, password
- timestamps

## API Routes

- `POST /api/signup` - User registration
- `POST /api/login` - User login
- `GET /api/user` - Get current user
- `POST /api/logout` - User logout

## Production Build

**Build frontend:**
```bash
npm run build
```

**Optimize backend:**
```bash
composer install --no-dev
php artisan config:cache
```

## Common Issues & Solutions

### Database Connection Error
If you see "SQLSTATE[HY000] [2002] No connection could be made" error:

1. **Check your `.env` file in backend folder**
   ```env
   DB_CONNECTION=sqlite
   ```
   Make sure it's set to `sqlite`, not `mysql`

2. **Run migrations again**
   ```bash
   cd backend
   php artisan migrate:fresh
   ```

3. **Clear config cache**
   ```bash
   php artisan config:clear
   php artisan cache:clear
   ```

### Frontend API Connection Issues
If frontend can't connect to backend:

1. **Make sure backend is running**
   ```bash
   cd backend
   php artisan serve
   ```

2. **Check frontend .env file**
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

3. **Restart frontend server**
   ```bash
   cd Frontend
   npm run dev
   ```

## Notes

- Frontend runs on port 8080
- Backend runs on port 8000
- JWT tokens stored in localStorage
- Responsive design for mobile devices