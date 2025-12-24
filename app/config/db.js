const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'mysql-1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Password1122',
  database: process.env.DB_NAME || 'demo'
});



db.connect(err => {
  if (err) throw err;
  console.log('Connected to database');
});

module.exports = db;