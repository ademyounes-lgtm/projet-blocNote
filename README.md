# Notes App - Personal Notes Management Application

A full-stack web application for managing personal notes with user authentication, built with Laravel 11 and React 18.

## Features

- ✅ User Registration and Authentication (Sanctum tokens)
- ✅ Complete CRUD operations for notes
- ✅ Priority levels (Low, Medium, High)
- ✅ Responsive UI design
- ✅ Real-time API communication
- ✅ Secure token-based authentication

## Technology Stack

### Backend

- **Laravel 11** - PHP web framework
- **Laravel Sanctum** - Token authentication
- **SQLite/MySQL** - Database
- **Eloquent ORM** - Database abstraction

### Frontend

- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

## Project Structure

```
projappnote/
├── backend/              # Laravel API
│   ├── app/
│   │   ├── Models/      # Eloquent models
│   │   └── Http/
│   │       └── Controllers/
│   ├── config/          # Configuration files
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/          # API routes
│   ├── .env.example
│   └── composer.json
├── frontend/            # React application
│   ├── src/
│   │   ├── pages/       # React pages
│   │   ├── components/  # React components
│   │   ├── contexts/    # Auth context
│   │   ├── services/    # API services
│   │   ├── styles/      # CSS files
│   │   └── App.js
│   ├── public/
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- PHP 8.2+
- Composer
- Node.js 16+ and npm
- SQLite (comes with PHP) or MySQL

### Backend Setup (Laravel)

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
composer install
```

3. Create environment file:

```bash
cp .env.example .env
```

4. Generate application key:

```bash
php artisan key:generate
```

5. Create database and run migrations:

```bash
# For SQLite (automatic)
touch database/database.sqlite

# Run migrations
php artisan migrate

# Seed database with test data
php artisan db:seed
```

6. Start Laravel development server:

```bash
php artisan serve
```

The API will be available at: `http://localhost:8000`

### Frontend Setup (React)

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm start
```

The application will open at: `http://localhost:3000`

## API Documentation

### Authentication Endpoints

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| POST   | `/api/register` | Register new user           |
| POST   | `/api/login`    | Login user (returns token)  |
| POST   | `/api/logout`   | Logout user (requires auth) |
| GET    | `/api/me`       | Get current user info       |

### Notes Endpoints (Require Authentication)

| Method | Endpoint          | Description          |
| ------ | ----------------- | -------------------- |
| GET    | `/api/notes`      | Get all user's notes |
| POST   | `/api/notes`      | Create new note      |
| PUT    | `/api/notes/{id}` | Update note          |
| DELETE | `/api/notes/{id}` | Delete note          |

### Request/Response Examples

#### Register

```json
POST /api/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password",
  "password_confirmation": "password"
}
```

#### Login

```json
POST /api/login
{
  "email": "john@example.com",
  "password": "password"
}

Response:
{
  "token": "1|xxxx...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Create Note

```json
POST /api/notes (with Authorization: Bearer {token})
{
  "title": "My First Note",
  "content": "This is the content",
  "priority": "high"
}
```

## Testing

### Test Credentials

- **Email:** test@example.com
- **Password:** password

These are created automatically by the seeder.

### Manual Testing Checklist

- [ ] Register new user
- [ ] Login with credentials
- [ ] Create a note
- [ ] Edit existing note
- [ ] Delete note with confirmation
- [ ] Logout and redirect to login
- [ ] Access /notes without login redirects to /login
- [ ] Test priority badges display correctly
- [ ] Test responsive design on mobile

## CORS Configuration

CORS is configured in `backend/config/cors.php` to allow requests from:

- `localhost:3000`
- `localhost:5173`
- `127.0.0.1:3000`
- `127.0.0.1:5173`

## Development Notes

### Adding New Features

1. **Backend:**
   - Create model in `app/Models/`
   - Create migration in `database/migrations/`
   - Create controller in `app/Http/Controllers/`
   - Add routes in `routes/api.php`

2. **Frontend:**
   - Create page component in `src/pages/`
   - Create reusable components in `src/components/`
   - Add API methods in `src/services/api.js`
   - Update routes in `src/App.js`

### Common Issues

**CORS Error:**

- Ensure both servers are running
- Check `Sanctum_STATEFUL_DOMAINS` in `.env`

**Token Not Persisting:**

- Check browser localStorage
- Verify token is being sent in Authorization header

**Database Connection Error:**

- Ensure `database.sqlite` exists (SQLite)
- Check DB credentials in `.env` (MySQL)

## Deployment

### Preparation

1. Set production environment variables
2. Build React frontend: `npm run build`
3. Configure web server to serve frontend
4. Set `APP_DEBUG=false` in Laravel `.env`

### Requirements

- PHP 8.2+
- Web server (Apache, Nginx)
- Database (SQLite, MySQL)

## Project Report Content

The PDF report includes:

1. **Introduction** - Project overview and objectives
2. **Architecture** - Technical diagram and design decisions
3. **Screenshots** - UI examples with commentary
4. **Code Samples** - Key controller and component implementations
5. **Challenges & Solutions** - Issues encountered and resolutions
6. **Testing** - Manual test results and validation
7. **Conclusions** - Learning outcomes and potential improvements

## Bonus Features

Potential enhancements:

- [ ] Search notes by title
- [ ] Filter by priority level
- [ ] Export notes to PDF
- [ ] Tags/Categories for notes
- [ ] Note sharing with other users
- [ ] Dark mode theme
- [ ] Rich text editor for content

## License

MIT License - This project is for educational purposes.

## Contact

For questions or issues, please contact your instructor.
