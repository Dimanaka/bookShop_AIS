const User = require('../models/userModel');

exports.createUser = (req, res) => {
  const { Email, First_Name, Last_Name, Password, Shipping_Address, Phone, Role } = req.body;

  User.findByEmail(Email, (err, result) => {
    if (err) return res.status(500).send({ message: 'Помилка перевірки користувача' });

    if (result.length > 0) {
      return res.status(400).json({ message: 'Користувач з такою поштою вже існує' });
    }
    const newUser = {
      First_Name,
      Last_Name,
      Email,
      Password,
      Shipping_Address,
      Phone,
      Role
    };

    User.create(newUser, (err, result) => {
      if (err) return res.status(500).json({ message: 'Помилка реєстрації' });
      res.status(201).json({
        message: 'Користувач успішно зареєстрований',
        user_id: result.insertId
      });
    });
  });
};

exports.getUsers = (req, res) => {
  User.findAll((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.getUser = (req, res) => {
  const { id } = req.params;
  User.findById(id, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.updateUser = (req, res) => {
  const { id } = req.params;
  User.update(id, req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('User updated successfully');
    
  });
};

exports.deleteUser = (req, res) => {
  const { id } = req.params;
  User.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('User deleted successfully');
  });
};

exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email та пароль є обов’язковими' });
  }
  User.findByEmail(email, (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Помилка сервера' });
    }

    if (!result || result.length === 0) {
      return res.status(401).json({ message: 'Неправильний email або пароль' });
    }

    const user = result[0];

    if (user.Password !== password) {
      return res.status(401).json({ message: 'Неправильний email або пароль' });
    }

    res.json({
      User_ID: user.User_ID,
      First_Name: user.First_Name,
      Last_Name: user.Last_Name,
      Shipping_Address: user.Shipping_Address,
      Email: user.Email,
      Phone: user.Phone,
      Role: user.Role
    });
  });
};