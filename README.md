# Node.js + React Authentication Template

A full-stack authentication template with Node.js, Express, MySQL, and React.

## Features

- User authentication with JWT tokens
- Password hashing with bcrypt (12 rounds of salt)
- MySQL database with user table
- Express.js REST API
- React frontend with protected routes
- Environment-based configuration (development/production)
- Login page with redirect to dashboard

## Tech Stack

### Backend
- Node.js & Express.js
- MySQL (mysql2)
- JWT for authentication
- bcrypt for password hashing
- express-validator for input validation
- CORS enabled

### Frontend
- React 18
- React Router for routing
- Protected routes
- localStorage for token persistence

## Project Structure

```
template/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Login & Dashboard pages
│   │   ├── services/      # API service
│   │   └── App.jsx
│   └── package.json
├── server/                # Node.js backend
│   ├── config/           # Configuration files
│   ├── database/         # SQL schema
│   └── src/
│       ├── controllers/  # Request handlers
│       ├── models/       # Database models
│       ├── routes/       # API routes
│       ├── services/     # Business logic
│       ├── middleware/   # Auth middleware
│       └── server.js
├── .env.example          # Environment variables template
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install
```

### 2. Database Setup

Create a MySQL database and run the schema:

```bash
mysql -u root -p
```

```sql
CREATE DATABASE auth_template;
USE auth_template;
SOURCE server/database/schema.sql;
```

### 3. Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Update the following in `.env`:
- Database credentials (DEV_DB_USER, DEV_DB_PASSWORD, etc.)
- JWT secret (DEV_JWT_SECRET)
- Port configurations

### 4. Run the Application

#### Development Mode (Both server and client)
```bash
npm run dev
```

#### Run Server Only
```bash
npm run server:dev
```

#### Run Client Only
```bash
npm run client
```

The server will run on `http://localhost:5000` and the client on `http://localhost:3000`.

## API Endpoints

### Public Routes
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Protected Routes (Require JWT token)
- `GET /api/users/profile` - Get user profile
- `GET /api/users` - Get all users

## Usage

1. Start the server and client
2. Navigate to `http://localhost:3000`
3. You'll be redirected to the login page
4. Register a new user or login with existing credentials
5. Upon successful login, you'll be redirected to the dashboard
6. The JWT token is stored in localStorage
7. Protected routes require authentication

## Security Features

- Passwords hashed with bcrypt (12 salt rounds)
- JWT token-based authentication
- Protected API routes with middleware
- Input validation on all endpoints
- CORS configuration
- SQL injection prevention with parameterized queries

## Environment Configuration

The app supports two environments:
- **Development**: Uses DEV_* environment variables
- **Production**: Uses production environment variables

Set `NODE_ENV=production` for production mode.

## License

ISC
