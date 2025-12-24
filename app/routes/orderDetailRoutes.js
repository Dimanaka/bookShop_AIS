const express = require('express');
const router = express.Router();
const orderDetailController = require('../controllers/orderDetaliController');

router.post('/', orderDetailController.createOrderDetail);
router.get('/:id', orderDetailController.getOrderDetails);
router.put('/:id', orderDetailController.updateOrderDetail);
router.delete('/:id', orderDetailController.deleteOrderDetail);

module.exports = router;
