const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: 'mysql-container',
    user: 'root',
    password: 'root123',
    database: 'testdb'
});

db.connect((err) => {

    if(err){
        console.log('Database connection failed');
        console.log(err);
    } else {
        console.log('Connected to MySQL');
    }
});

const createTableQuery = `
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
)
`;

db.query(createTableQuery, (err) => {

    if(err){
        console.log(err);
    } else {
        console.log('Users table ready');
    }
});

app.use(express.static(path.join(__dirname, 'public')));

app.post('/submit', (req, res) => {

    const { name, email } = req.body;

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

    db.query(sql, [name, email], (err, result) => {

        if(err){
            console.log(err);
            res.send('Error storing data');
        } else {
            res.send('Registration Successful 🎉');
        }
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
