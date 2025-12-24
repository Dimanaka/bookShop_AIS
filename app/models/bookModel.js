const db = require('../config/db');

const Book = {
  create: (data, callback) => {
    const query = 'INSERT INTO book SET ?';
    db.query(query, data, callback);
  },
  findAll: callback => {
    db.query('SELECT * FROM book', callback);
  },
  findById: (id, callback) => {
    db.query('SELECT * FROM book WHERE Book_ID = ?', [id], callback);
  },
  update: (id, data, callback) => {
    const query = 'UPDATE book SET ? WHERE Book_ID = ?';
    db.query(query, [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM book WHERE Book_ID = ?', [id], callback);
  }
};

module.exports = Book;
