const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const hashPassword = require('./middleware/hashPassword');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/register', (req, res) => {
    res.render('register');
});

app.post('/register', hashPassword, (req, res) => {
    // In a real app, you would save the user to the database here
    const { username, email, hashedPassword } = req.body;

    console.log(`User registered: ${username} (${email})`);
    console.log(`Hashed Password: ${hashedPassword}`);

    res.render('success', { hashedPassword });
});

// Root route redirect
app.get('/', (req, res) => {
    res.redirect('/register');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
