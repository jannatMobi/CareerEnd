// CareerBridge AI - Main Backend File
// Career Discovery and Career Recommendation use REST API and MySQL.
// Skill Assessment and Skill Gap Analysis use frontend sample data only.

// Step 1: Load the packages.
const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config();

// Step 2: Create the server.
const app = express();
const PORT = process.env.PORT || 3000;
const DATA = require('./data/career-data.json');

// Step 3: Allow the frontend to send JSON data.
app.use(express.json());

// Load the latest files after changes.
app.use(function (req, res, next) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    next();
});

// Show the website files from the public folder.
app.use(express.static(path.join(__dirname, 'public')));

// Step 4: Connect to MySQL.
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'careerbd',
    waitForConnections: true,
    connectionLimit: 5
});

// Step 5: Check the server and MySQL connection.
app.get('/api/health', async function (req, res) {
    try {
        await db.query('SELECT 1');
        res.json({
            success: true,
            message: 'Backend and MySQL connected.'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'MySQL connection failed. Check the database settings.'
        });
    }
});

// Step 6: Load the two separate backend files.
// One file handles Career Discovery and the other handles Career Recommendation.
require('./backend/careerDiscovery')(app, db, DATA);
require('./backend/careerRecommendation')(app, db, DATA);

// Step 7: Start the server.
app.listen(PORT, function () {
    console.log('CareerBridge AI running at http://localhost:' + PORT);
});
