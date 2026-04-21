// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// In-memory database
let students = [];

// POST /login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '1234') {
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// GET /students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST /add
app.post('/add', (req, res) => {
    const { name, email, course } = req.body;
    if (!name || !email || !course) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    students.push({ name, email, course });
    res.json({ success: true, message: 'Student added successfully' });
});

// PUT /update/:index
app.put('/update/:index', (req, res) => {
    const index = parseInt(req.params.index);
    const { name, email, course } = req.body;
    
    if (index >= 0 && index < students.length) {
        if (!name || !email || !course) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        students[index] = { name, email, course };
        res.json({ success: true, message: 'Student updated successfully' });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// DELETE /delete/:index
app.delete('/delete/:index', (req, res) => {
    const index = parseInt(req.params.index);
    if (index >= 0 && index < students.length) {
        students.splice(index, 1);
        res.json({ success: true, message: 'Student deleted successfully' });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
