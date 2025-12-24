const orderDetail = require('../models/orderDetailModel');

exports.createOrderDetail = (req, res) => {
  orderDetail.create(req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).send('Book added successfully');
  });
};

exports.getOrderDetails = (req, res) => {
  const { id } = req.params;
  orderDetail.findByOrderId(id, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.updateOrderDetail = (req, res) => {
  const { id } = req.params;
  orderDetail.update(id, req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Book updated successfully');
  });
};

exports.deleteOrderDetail = (req, res) => {
  const { id } = req.params;
  orderDetail.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Book deleted successfully');
  });
};
