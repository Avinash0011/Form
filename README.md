# Registration Form with Password Hashing

A simple registration form that securely stores user data in a SQLite database with password hashing using bcrypt.

## Features

- User registration with username, email, and password
- Password hashing using bcrypt middleware
- SQLite database for data storage
- Modern, responsive UI
- Form validation and error handling
- View registered users functionality

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

```bash
npm run setup-db
```

This will create the SQLite database and the users table.

### 3. Start the Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
├── database/
│   ├── setup.js          # Database setup script
│   └── registration.db   # SQLite database (created after setup)
├── middleware/
│   └── hashPassword.js   # bcrypt password hashing middleware
├── public/
│   └── index.html        # Registration form UI
├── server.js             # Express server with routes
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## API Endpoints

- `GET /` - Serves the registration form
- `POST /register` - Registers a new user (with password hashing)
- `GET /users` - Returns list of all registered users (without passwords)

## Security Features

- Passwords are hashed using bcrypt with salt rounds of 10
- Input validation on both client and server side
- SQL injection prevention using parameterized queries
- Unique constraints on username and email

## Database Schema

The `users` table contains:
- `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
- `username` (TEXT, UNIQUE, NOT NULL)
- `email` (TEXT, UNIQUE, NOT NULL)
- `password_hash` (TEXT, NOT NULL)
- `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

## Dependencies

- **express** - Web framework
- **bcrypt** - Password hashing
- **sqlite3** - SQLite database driver
- **body-parser** - Request body parsing
- **nodemon** - Development auto-restart (dev dependency)
