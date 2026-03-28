const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');

const app = express();
const port = 3000;

// Security Middleware (Helmet)
app.use(helmet());

// Additional Security Headers
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
});

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Request Logging Middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// --- MySQL Connection Configuration ---
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Update with your MySQL username
    password: '1234567899',      // Update with your MySQL password
    database: 'autoparts_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Initialize Database Tables and Indexes
const initializeDB = async () => {
    const connection = await db.promise().getConnection();
    try {
        console.log('Connected to MySQL Database Pool!');

        // Create Users Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                profile_image LONGTEXT,
                bio TEXT,
                phone VARCHAR(20),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_email (email)
            )
        `);

        // Create Products Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id BIGINT PRIMARY KEY,
                user_id INT,
                name_en VARCHAR(255) NOT NULL,
                name_ar VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                contact VARCHAR(50) NOT NULL,
                category VARCHAR(50) DEFAULT 'all',
                \`condition\` VARCHAR(50) DEFAULT 'New',
                location VARCHAR(100) DEFAULT 'Cairo',
                seller_name VARCHAR(100) DEFAULT 'Guest',
                date DATE NOT NULL,
                image LONGTEXT NOT NULL,
                isNew BOOLEAN DEFAULT 0,
                status VARCHAR(20) DEFAULT 'available',
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_status_date (status, date),
                INDEX idx_user_id (user_id),
                INDEX idx_category (category)
            )
        `);

        // Update tables for existing installations
        const alterQueries = [
            "ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_image LONGTEXT",
            "ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT",
            "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20)",
            "ALTER TABLE products ADD COLUMN IF NOT EXISTS location VARCHAR(100) DEFAULT 'Cairo'",
            "ALTER TABLE products ADD COLUMN IF NOT EXISTS seller_name VARCHAR(100) DEFAULT 'Guest'",
            "ALTER TABLE products ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'available'"
        ];

        for (const q of alterQueries) {
            try { await connection.query(q); } catch (e) { /* Ignore if exists */ }
        }

        console.log('Database Schema Initialized Successfully.');
    } catch (err) {
        console.error('Database Initialization Error:', err);
    } finally {
        connection.release();
    }
};

initializeDB();

// Simple Rate Limiter for Auth Routes
const loginAttempts = new Map();
const authRateLimiter = (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    const limit = 10; // 10 attempts
    const windowMs = 15 * 60 * 1000; // 15 minutes

    if (!loginAttempts.has(ip)) {
        loginAttempts.set(ip, { count: 1, firstAttempt: now });
        return next();
    }

    const attempts = loginAttempts.get(ip);
    if (now - attempts.firstAttempt > windowMs) {
        loginAttempts.set(ip, { count: 1, firstAttempt: now });
        return next();
    }

    attempts.count++;
    if (attempts.count > limit) {
        return res.status(429).json({ error: 'Too many attempts. Please try again later.' });
    }
    next();
};

// --- Auth Endpoints ---

app.post('/api/register', authRateLimiter, async (req, res) => {
    const { full_name, email, password } = req.body;
    console.log(`Registration attempt for: ${email}`);
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = 'INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)';
        db.query(query, [full_name, email, hashedPassword], (err, results) => {
            if (err) {
                console.error(`Registration error for ${email}:`, err.message);
                if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Email already exists' });
                return res.status(500).json({ error: err.message });
            }
            console.log(`User registered successfully: ${email}`);
            res.status(201).json({ message: 'User registered successfully' });
        });
    } catch (error) {
        console.error(`Bcrypt error:`, error.message);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/login', authRateLimiter, (req, res) => {
    const { email, password } = req.body;
    console.log(`Login attempt for: ${email}`);
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) {
            console.error(`Login error for ${email}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (results.length === 0) {
            console.log(`Login failed: User not found (${email})`);
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log(`Login failed: Password mismatch (${email})`);
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        console.log(`User logged in successfully: ${email}`);
        res.json({ 
            message: 'Login successful', 
            user: { 
                id: user.id, 
                full_name: user.full_name, 
                email: user.email,
                profile_image: user.profile_image,
                bio: user.bio,
                phone: user.phone
            } 
        });
    });
});

app.put('/api/users/:id', (req, res) => {
    const { full_name, bio, phone, profile_image, userId: requesterId } = req.body;
    const userId = req.params.id;

    // Security check: ensure user is updating their own profile
    if (parseInt(userId) !== parseInt(requesterId)) {
        return res.status(403).json({ error: 'Unauthorized profile update' });
    }

    console.log(`Updating profile for user ID: ${userId}`);

    const query = 'UPDATE users SET full_name = ?, bio = ?, phone = ?, profile_image = ? WHERE id = ?';
    db.query(query, [full_name, bio, phone, profile_image, userId], (err, results) => {
        if (err) {
            console.error(`Error updating user ${userId}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        
        // Fetch updated user to return
        db.query('SELECT id, full_name, email, profile_image, bio, phone FROM users WHERE id = ?', [userId], (err, userResults) => {
            if (err) {
                console.error(`Error fetching updated user ${userId}:`, err.message);
                return res.status(500).json({ error: err.message });
            }
            console.log(`Profile updated successfully for user ID: ${userId}`);
            res.json({ message: 'Profile updated successfully', user: userResults[0] });
        });
    });
});

// --- API Endpoints ---

app.get('/api/products', (req, res) => {
    const query = "SELECT * FROM products WHERE status = 'available' ORDER BY date DESC";
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/products', (req, res) => {
    const p = req.body;
    
    // Server-side Validation
    if (!p.id || !p.user_id || !p.name_en || !p.price || !p.contact || !p.image) {
        return res.status(400).json({ error: 'Missing required product fields' });
    }

    const query = 'INSERT INTO products (id, user_id, name_en, name_ar, price, contact, category, \`condition\`, location, seller_name, date, image, isNew, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [p.id, p.user_id, p.name_en, p.name_ar || p.name_en, p.price, p.contact, p.category || 'all', p.condition || 'New', p.location || 'Cairo', p.seller_name || 'Guest', p.date, p.image, p.isNew ? 1 : 0, 'available'];
    db.query(query, values, (err, results) => {
        if (err) {
            console.error('MySQL Insert Error:', err);
            return res.status(500).json({ error: 'Database failed to save product' });
        }
        res.status(201).json({ message: 'Product added successfully', id: p.id });
    });
});

// Get My Listings
app.get('/api/products/user/:userId', (req, res) => {
    const { userId } = req.params;
    const query = 'SELECT * FROM products WHERE user_id = ? ORDER BY date DESC';
    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.delete('/api/products/:id', (req, res) => {
    const { userId } = req.body; // Sent from frontend
    const productId = req.params.id;

    // First, verify ownership
    const verifyQuery = 'SELECT user_id FROM products WHERE id = ?';
    db.query(verifyQuery, [productId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Product not found' });
        if (results[0].user_id !== userId) return res.status(403).json({ error: 'Forbidden: You do not own this product' });

        // If ownership is verified, proceed with deletion
        const deleteQuery = 'DELETE FROM products WHERE id = ?';
        db.query(deleteQuery, [productId], (err, deleteResult) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product deleted successfully' });
        });
    });
});

app.put('/api/products/:id/status', (req, res) => {
    const { status, userId } = req.body;
    const productId = req.params.id;

    // First, verify ownership
    const verifyQuery = 'SELECT user_id FROM products WHERE id = ?';
    db.query(verifyQuery, [productId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Product not found' });
        if (results[0].user_id !== userId) return res.status(403).json({ error: 'Forbidden: You do not own this product' });

        // If ownership is verified, proceed with update
        const updateQuery = 'UPDATE products SET status = ? WHERE id = ?';
        db.query(updateQuery, [status, productId], (err, updateResult) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product status updated successfully' });
        });
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong on the server!' });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
