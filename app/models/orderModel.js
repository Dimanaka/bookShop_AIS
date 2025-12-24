const db = require('../config/db');

const Order = {
  create: (data, callback) => {
    const query = 'INSERT INTO `order` SET ?';
    db.query(query, data, (err,result)=>{
      callback(null,{order_id: result.insertId});
    });
  },
  findAll: callback => {
    db.query('SELECT * FROM `order`', callback);
  },
  findById: (id, callback) => {
    db.query('SELECT * FROM `order` WHERE Order_ID = ?', [id], callback);
  },
  update: (id, data, callback) => {
    const query = 'UPDATE `order` SET ? WHERE Order_ID = ?';
    db.query(query, [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM `order` WHERE Order_ID = ?', [id], callback);
  }
};

module.exports = Order;
