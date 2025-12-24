const db = require('../config/db');

const orderDetail = {
  create: (data, callback) => {
    const query = 'INSERT INTO `order_detail` SET ?';
    db.query(query, data, callback);
  },
  findByOrderId: (id, callback) => {
    db.query('SELECT * FROM `order_detail` WHERE Order_ID = ?', [id], callback);
  },
  update: (id, data, callback) => {
    const query = 'UPDATE `order_detail` SET ? WHERE Detail_ID = ?';
    db.query(query, [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM `order_detail` WHERE Detail_ID = ? ', [id], callback);
  }
};

module.exports = orderDetail;
