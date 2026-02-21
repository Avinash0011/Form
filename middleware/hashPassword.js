const bcrypt = require('bcrypt');
const saltRounds = 10;

// Middleware function to hash password
const hashPassword = async (req, res, next) => {
    try {
        // Check if password exists in the request body
        if (!req.body.password) {
            return res.status(400).json({ error: 'Password is required' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
        
        // Replace the plain password with the hashed password
        req.body.password = hashedPassword;
        
        // Continue to the next middleware or route handler
        next();
    } catch (error) {
        console.error('Error hashing password:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = hashPassword;
