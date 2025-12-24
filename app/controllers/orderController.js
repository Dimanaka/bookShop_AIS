const Order = require('../models/orderModel');

exports.createOrder = (req, res) => {
  Order.create(req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({
      message: 'Order added successfully',
      order_id: result.order_id
    });
  });
};

exports.getOrders = (req, res) => {
  Order.findAll((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.getOrder = (req, res) => {
  const { id } = req.params;
  Order.findById(id, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.updateOrder = (req, res) => {
  const { id } = req.params;
  Order.update(id, req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Order updated successfully');
  });
};

exports.deleteOrder = (req, res) => {
  const { id } = req.params;
  Order.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Order deleted successfully');
  });
};
