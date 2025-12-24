const db = require('../config/db');

const User = {
  create: (data, callback) => {
    const query = 'INSERT INTO user SET ?';
    db.query(query, data, callback);
  },
  findAll: callback => {
    db.query('SELECT * FROM user', callback);
  },
  findById: (id, callback) => {
    db.query('SELECT * FROM user WHERE User_ID = ?', [id], callback);
  },
  findByEmail: (email, callback) => {
    const query = 'SELECT * FROM user WHERE Email = ?';
    db.query(query, [email], callback);
  },
  update: (id, data, callback) => {
    const query = 'UPDATE user SET ? WHERE User_ID = ?';
    db.query(query, [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM user WHERE User_ID = ?', [id], callback);
  }
};

module.exports = User;
