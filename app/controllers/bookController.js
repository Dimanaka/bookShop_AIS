const Book = require('../models/bookModel');

exports.createBook = (req, res) => {
  Book.create(req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).send('Book added successfully');
  });
};

exports.getBooks = (req, res) => {
  Book.findAll((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.getBook = (req, res) => {
  const { id } = req.params;
  Book.findById(id, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.updateBook = (req, res) => {
  const { id } = req.params;
  Book.update(id, req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Book updated successfully');
  });
};

exports.deleteBook = (req, res) => {
  const { id } = req.params;
  Book.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('Book deleted successfully');
  });
};
