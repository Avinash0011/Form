const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const hashPassword = require('./middleware/hashPassword');

const app = express();
const PORT = process.env.PORT || 3000;

// Database setup
const dbPath = path.join(__dirname, 'database', 'registration.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
    }
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Routes
// Serve the registration form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Registration endpoint with password hashing middleware
app.post('/register', hashPassword, (req, res) => {
    const { username, email, password } = req.body;

    // Validate input
    if (!username || !email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'All fields are required' 
        });
    }

    // Insert user into database
    const sql = `INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)`;
    
    db.run(sql, [username, email, password], function(err) {
        if (err) {
            console.error('Error inserting user:', err.message);
            
            // Handle unique constraint violations
            if (err.message.includes('UNIQUE constraint failed')) {
                if (err.message.includes('username')) {
                    return res.status(400).json({ 
                        success: false, 
                        message: 'Username already exists' 
                    });
                } else if (err.message.includes('email')) {
                    return res.status(400).json({ 
                        success: false, 
                        message: 'Email already exists' 
                    });
                }
            }
            
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }

        res.status(201).json({ 
            success: true, 
            message: 'User registered successfully!',
            userId: this.lastID
        });
    });
});

// Get all users (for testing purposes)
app.get('/users', (req, res) => {
    const sql = `SELECT id, username, email, created_at FROM users`;
    
    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error('Error fetching users:', err.message);
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }

        res.json({
            success: true,
            users: rows
        });
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down gracefully...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed.');
        }
        process.exit(0);
    });
});
