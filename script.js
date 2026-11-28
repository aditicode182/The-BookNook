// 1. Our list of books (title, author, price in rupees, category)
const books = [
  { id: 1,  title: "The Midnight Garden",     author: "Anita Rao",       price: 349, category: "Fiction",    color: "#7b4b94" },
  { id: 2,  title: "Rivers of Memory",        author: "Karan Mehta",     price: 299, category: "Fiction",    color: "#2f6f6d" },
  { id: 3,  title: "A Short Guide to Space",  author: "Dr. Neha Sharma", price: 499, category: "Science",    color: "#1e3a5f" },
  { id: 4,  title: "The Living Cell",         author: "Rohit Verma",     price: 449, category: "Science",    color: "#3a7d44" },
  { id: 5,  title: "Empires of the Indus",    author: "Meera Iyer",      price: 549, category: "History",    color: "#a0522d" },
  { id: 6,  title: "The Road to 1947",        author: "S. Banerjee",     price: 399, category: "History",    color: "#8b3a3a" },
  { id: 7,  title: "HTML & CSS for Beginners",author: "Priya Nair",      price: 599, category: "Technology", color: "#0f766e" },
  { id: 8,  title: "Learn JavaScript Fast",   author: "Amit Gupta",      price: 649, category: "Technology", color: "#b45309" },
  { id: 9,  title: "Cloud Basics with AWS",   author: "Rahul Singh",     price: 699, category: "Technology", color: "#334155" },
  { id: 10, title: "Small Habits, Big Change",author: "Isha Kapoor",     price: 249, category: "Self-help",  color: "#be185d" },
  { id: 11, title: "Focus in a Noisy World",  author: "Vikram Joshi",    price: 329, category: "Self-help",  color: "#4338ca" },
  { id: 12, title: "The Last Lighthouse",     author: "Sara Thomas",     price: 279, category: "Fiction",    color: "#0369a1" }
];

// 2. The cart starts empty. Each item looks like { id, quantity }
let cart = [];

// 3. Grab the HTML elements we need
const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCartButton = document.getElementById("clearCart");

// 4. Show books on the page (after applying search and category)
function showBooks() {
  const searchText = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = books.filter(function (book) {
    const matchesSearch =
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText);
    const matchesCategory = category === "All" || book.category === category;
    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    bookList.innerHTML = '<p class="empty">No books found. Try a different search.</p>';
    return;
  }

  bookList.innerHTML = "";
  filtered.forEach(function (book) {
    bookList.innerHTML += `
      <div class="book">
        <div class="cover" style="background:${book.color}">${book.title[0]}</div>
        <h3>${book.title}</h3>
        <p class="author">by ${book.author}</p>
        <p class="category">${book.category}</p>
        <p class="price">₹${book.price}</p>
        <button onclick="addToCart(${book.id})">Add to cart</button>
      </div>
    `;
  });
}

// 5. Add a book to the cart
function addToCart(bookId) {
  const existing = cart.find(function (item) {
    return item.id === bookId;
  });

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: bookId, quantity: 1 });
  }
  showCart();
}

// 6. Change quantity (+1 or -1). Remove the item if it reaches 0
function changeQuantity(bookId, change) {
  const item = cart.find(function (i) {
    return i.id === bookId;
  });
  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(function (i) {
      return i.id !== bookId;
    });
  }
  showCart();
}

// 7. Show the cart and calculate the total price
function showCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty">Your cart is empty.</p>';
    cartTotal.textContent = "₹0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach(function (item) {
    const book = books.find(function (b) {
      return b.id === item.id;
    });
    total += book.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${book.title}<br>₹${book.price} × ${item.quantity}</span>
        <span>
          <button onclick="changeQuantity(${book.id}, -1)">−</button>
          <button onclick="changeQuantity(${book.id}, 1)">+</button>
        </span>
      </div>
    `;
  });

  cartTotal.textContent = "₹" + total;
}

// 8. Clear the whole cart
clearCartButton.addEventListener("click", function () {
  cart = [];
  showCart();
});

// 9. Re-run the book list whenever the user types or changes category
searchInput.addEventListener("input", showBooks);
categoryFilter.addEventListener("change", showBooks);

// 10. Show everything when the page first loads
showBooks();
showCart();
