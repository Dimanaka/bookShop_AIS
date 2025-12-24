let cart = [];
let cartVisible = false;
let currentUser;

// Функція для отримання списку книг з API
async function fetchBooks() {
  try {
    const response = await fetch('http://localhost:3000/api/books');
    if (!response.ok) throw new Error("Помилка завантаження книг");
    const books = await response.json();
    displayBooks(books);
  } catch (error) {
    console.error("Помилка:", error);
  }
}

// Функція для відображення книг в каталозі
function displayBooks(books) {
  const booksList = document.getElementById('books');
  booksList.innerHTML = '';
  books.forEach(book => {
    const bookItem = document.createElement('li');
    bookItem.innerHTML = `
      ${book.Title} (${book.Year}) - ${book.Price} грн
      <button class="add-btn" onclick="addToCart(${book.Book_ID}, '${book.Title}', ${book.Price})">Додати до кошика</button>
    `;
    booksList.appendChild(bookItem);
  });
}

// Додати книгу до кошика
function addToCart(id, title, price) {
  const bookIndex = cart.findIndex(book => book.id === id);
  if (bookIndex === -1) {
    cart.push({ id: id, title: title, price: price, quantity: 1 });
  } else {
    cart[bookIndex].quantity++;
  }
  updateCartCount();
}

// Оновлення кількості товарів у кошику
function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.reduce((total, book) => total + book.quantity, 0); // Заміна на підрахунок загальної кількості книг
}

// Показати вміст кошика
function showCart() {
  cartVisible = !cartVisible;
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  cart.forEach((book, index) => {
    const cartItem = document.createElement('li');
    cartItem.innerHTML = `
      ${book.title} - ${book.price} грн x ${book.quantity}
      <button class="delete-btn" onclick="removeFromCart(${index})">Видалити</button>
    `;
    cartItems.appendChild(cartItem);
  });
  if(cartVisible){
    document.getElementById('cart').style.display = 'block';
  }
  else{
    document.getElementById('cart').style.display = 'none';
  }
}

// Видалити книгу з кошика
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartCount();
  showCart();
}

// Показати форму аутентифікації при оформленні замовлення
function checkout() {
  if (cart.length === 0) {
    alert("Кошик порожній!");
    return;
  }
  document.getElementById('user-auth').style.display = 'block';
}
// Показати форму входу
function showLoginForm() {
  document.getElementById('login-form').style.display = 'block';
  document.getElementById('registration-form').style.display = 'none';
}
// Показати форму реєстрації
function showRegisterForm() {
  document.getElementById('user-auth').style.display = 'none';
  document.getElementById('user-register').style.display = 'block';
}

// Функція для реєстрації нового користувача
async function registerUser() {
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const shippingAddress = document.getElementById('shippingAddress').value;
  const phone = document.getElementById('phone').value;

  const newUser = {
    First_Name: firstName,
    Last_Name: lastName,
    Email: email,
    Password: password,
    Shipping_Address: shippingAddress,
    Phone: phone,
    Role: "customer"
  };

  try {
    const response = await fetch('http://localhost:3000/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newUser)
    });

    const data = await response.json(); // Парсимо JSON відповідь

    if (response.ok) {
      alert("Реєстрація успішна!");
      currentUser = {id: data.user_id, shippingAddress: newUser.Shipping_Address}
      displayUserInfo(newUser);
    } else {
      alert(data.message || 'Помилка реєстрації');
    }
  } catch (error) {
    console.error("Помилка при реєстрації:", error);
  }
}
// Функція для входу користувача
async function loginUser() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('http://localhost:3000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();

    if (response.ok) {
      displayUserInfo(data);
      currentUser ={id: data.User_ID, shippingAddress: data.Shipping_Address}
    } else {
      alert(data.message || 'Помилка авторизації');
    }
  } catch (error) {
    console.error("Помилка при вході:", error);
  }
}

// Функція для відображення інформації про користувача
function displayUserInfo(user) {
  document.getElementById('user-auth').style.display = 'none';
  document.getElementById('user-register').style.display = 'none';
  document.getElementById('user-info').style.display = 'block';

  document.getElementById('user-details').textContent = `
    Ім'я: ${user.First_Name} ${user.Last_Name}
    Email: ${user.Email}
    Адреса: ${user.Shipping_Address}
    Телефон: ${user.Phone}
  `;
}

// Функція підтвердження замовлення
function confirmOrder()  {

  const totalAmount = cart.reduce((sum, book) => sum + book.price * book.quantity, 0);

  if (cart.length === 0) {
    alert("Кошик порожній!");
    return;
  }

  const order = {
    User_ID: currentUser.id,
    Order_Date: new Date().toISOString().split('T')[0],
    Status: 'Pending',
    Total_Amount: totalAmount,
    Shipping_Address: currentUser.shippingAddress
  };

  fetch('http://localhost:3000/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(order)
  })
    .then(response => response.json()) 
    .then(data => {
      if (data && data.order_id) { 
        alert("Замовлення успішно оформлено!");
        const orderId = data.order_id; 

        // Додаємо деталі замовлення для кожного товару в кошику
        cart.forEach(cartItem => {
          const currentItem = {
            Book_ID: cartItem.id,
            Order_ID: orderId,
            Quantity: cartItem.quantity,
            Price: cartItem.price
          };

          fetch('http://localhost:3000/api/orderdetail', { 
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(currentItem)
          })
            .catch(error => console.error("Помилка додавання деталей замовлення:", error));
        });

        cart = [];
        currentUser ={};
        document.getElementById('user-info').style.display = 'none';
        updateCartCount();
        showCart();
      } else {
        alert("Помилка при оформленні замовлення");
      }
    })
    .catch(error => console.error("Помилка:", error));
}

fetchBooks();
