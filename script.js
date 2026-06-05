const menuItems = [
  {
    id: 1,
    name: 'Chicken Shawarma',
    price: 60,
    description: 'Tender grilled chicken wrapped in warm pita with fresh vegetables and our signature sauce',
    image: 'https://images.unsplash.com/photo-1719282431565-3b30bb7d2658?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Veggie Shawarma',
    price: 65,
    description: 'Healthy mix of grilled vegetables, hummus, and crispy falafel in soft pita bread',
    image: 'https://images.unsplash.com/photo-1646530208887-8a791bff4701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Sisig Shawarma',
    price: 70,
    description: 'Filipino fusion! Crispy sisig with vegetables wrapped in pita, a local favorite',
    image: 'images/pork-shawarma.jpg'
  },
  {
    id: 4,
    name: 'Beef Shawarma',
    price: 75,
    description: 'Premium beef strips marinated in special spices, served with tahini sauce and pickles',
    image: 'https://images.unsplash.com/photo-1699728088614-7d1d4277414b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 5,
    name: 'Lemonade',
    price: 25,
    description: 'Freshly squeezed lemonade, perfectly sweet and refreshing',
    image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 6,
    name: 'Apple Juice',
    price: 25,
    description: 'Pure apple juice made from fresh, crisp apples',
    image: 'images/apple-juice.jpg'
  },
  {
    id: 7,
    name: 'Pineapple Juice',
    price: 25,
    description: 'Tropical pineapple juice, sweet and tangy',
    image: 'images/pineapple-juice.jpg'
  }
];

let orderItems = [];

const menuGrid = document.getElementById('menuGrid');
const orderItemsDiv = document.getElementById('orderItems');
const totalAmount = document.getElementById('totalAmount');
const paymentMethod = document.getElementById('paymentMethod');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const mobileBtn = document.getElementById('mobileBtn');
const navLinks = document.getElementById('navLinks');

function renderMenu() {
  menuGrid.innerHTML = menuItems.map(item => `
    <div class="card">
      <div class="card-image">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='images/pork-shawarma.jpg'">
      </div>
      <div class="card-body">
        <div class="card-title">
          <h3>${item.name}</h3>
          <span class="price">₱${item.price}</span>
        </div>
        <p>${item.description}</p>
        <button onclick="addToOrder(${item.id})">Add to Order</button>
      </div>
    </div>
  `).join('');
}

function addToOrder(id) {
  const item = menuItems.find(product => product.id === id);
  const existingItem = orderItems.find(order => order.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    orderItems.push({ ...item, quantity: 1 });
  }

  renderOrder();
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

function removeFromOrder(id) {
  const existingItem = orderItems.find(item => item.id === id);

  if (existingItem && existingItem.quantity > 1) {
    existingItem.quantity -= 1;
  } else {
    orderItems = orderItems.filter(item => item.id !== id);
  }

  renderOrder();
}

function getTotalAmount() {
  return orderItems.reduce((total, item) => total + item.price * item.quantity, 0);
}

function renderOrder() {
  if (orderItems.length === 0) {
    orderItemsDiv.innerHTML = '<p class="empty-order">Your order is empty. Add some delicious items from the menu!</p>';
  } else {
    orderItemsDiv.innerHTML = orderItems.map(item => `
      <div class="order-line">
        <div class="order-name">
          <strong>${item.name}</strong>
          <span>₱${item.price} each</span>
        </div>
        <div class="qty-controls">
          <button class="minus" onclick="removeFromOrder(${item.id})">−</button>
          <strong>${item.quantity}</strong>
          <button class="plus" onclick="addToOrder(${item.id})">+</button>
          <span class="line-total">₱${item.price * item.quantity}</span>
        </div>
      </div>
    `).join('');
  }

  totalAmount.textContent = `₱${getTotalAmount()}`;
}

function placeOrder() {
  if (orderItems.length === 0) {
    alert('Please add items to your order first!');
    return;
  }

  const orderSummary = orderItems
    .map(item => `${item.quantity}x ${item.name} - ₱${item.price * item.quantity}`)
    .join('\n');

  alert(`Order Confirmed!\n\nYour Order:\n${orderSummary}\n\nTotal: ₱${getTotalAmount()}\nPayment Method: ${paymentMethod.value}\n\nThank you for choosing ShawarmaLicious! Your order will be ready shortly.`);
  orderItems = [];
  renderOrder();
}

mobileBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  mobileBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileBtn.textContent = '☰';
  });
});

placeOrderBtn.addEventListener('click', placeOrder);
renderMenu();
renderOrder();
