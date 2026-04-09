// База данных товаров
const productsDB = {
    popular: [
        { id: 1, name: "Прага", category: "torty", price: 1500, image: "img/Простые торты.jpeg", hasImage: true },
        { id: 2, name: "Печенько", category: "pechenye", price: 250, image: "img/Bakery style chocolate chip cookies.jpeg", hasImage: true },
        { id: 3, name: "Пончик Соленая Карамель", category: "ponchiki", price: 320, image: "img/255.jpg", hasImage: true },
        { id: 4, name: "Чизкейн", category: "pirozhnye", price: 350, image: "img/screenshot_3_60.jpg", hasImage: true }
    ],
    all: [
        { id: 1, name: "Прага", category: "torty", price: 1500, image: "img/Простые торты.jpeg", hasImage: true },
        { id: 2, name: "Печенько", category: "pechenye", price: 250, image: "img/Bakery style chocolate chip cookies.jpeg", hasImage: true },
        { id: 3, name: "Пончик Соленая Карамель", category: "ponchiki", price: 320, image: "img/255.jpg", hasImage: true },
        { id: 4, name: "Чизкейн", category: "pirozhnye", price: 350, image: "img/screenshot_3_60.jpg", hasImage: true },
        { id: 5, name: "Наполеон", category: "torty", price: 1510, image: "img/Наполеон.jpg", hasImage: true },
        { id: 6, name: "Медовик", category: "torty", price: 1200, image: "img/Медовик.jpg", hasImage: true },
        { id: 7, name: "Красный бархат", category: "torty", price: 1210, image: "img/Красный бархат.jpg", hasImage: true },
        { id: 8, name: "Пончик Клубничный", category: "ponchiki", price: 280, image: "img/Клубничка пончик.jpg", hasImage: true },
        { id: 9, name: "Пончик Шоколадный", category: "ponchiki", price: 280, image: "img/Шоко пончик.jpg", hasImage: true },
        { id: 10, name: "Пончик с Матчей", category: "ponchiki", price: 300, image: "img/Матча пончик.jpg", hasImage: true },
        { id: 11, name: "Эклер классический", category: "pirozhnye", price: 200, image: "img/Эке.jpg", hasImage: true },
        { id: 12, name: "Макарон ассорти", category: "pirozhnye", price: 110, image: "img/Макарон ассорти.jpg", hasImage: true },
        { id: 13, name: "Тирамису", category: "pirozhnye", price: 390, image: "img/Тирамису.jpg", hasImage: true },
        { id: 14, name: "Шоколадное печенье", category: "pechenye", price: 195, image: "img/Шоко печенье.jpg", hasImage: true },
        { id: 15, name: "Печенье с джемом", category: "pechenye", price: 200, image: "img/Печенье с джемом.jpg", hasImage: true },
        { id: 16, name: "Песочное кольцо", category: "pechenye", price: 215, image: "img/Песочное кольцо.jpg", hasImage: true },
        { id: 17, name: "Трюфель", category: "exclusive", price: 600, image: "img/Трюфель.jpg", hasImage: true },
        { id: 18, name: "Фондан десерт", category: "exclusive", price: 800, image: "img/Фондан.jpg", hasImage: true },
        { id: 19, name: "Парфе с манго", category: "exclusive", price: 559, image: "img/Парфе с манго.jpg", hasImage: true },
        { id: 20, name: "Профитроли", category: "exclusive", price: 240, image: "img/Профитроли.jpg", hasImage: true }
    ]
};

let cart = JSON.parse(localStorage.getItem('bimboCart')) || [];

let account = JSON.parse(localStorage.getItem('bimboAccount')) || { name: "Гость", email: "guest@example.com", phone: "", address: "" };

function saveCart() {
    localStorage.setItem('bimboCart', JSON.stringify(cart));
    updateCartCount();
}
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
}

function addToCart(productId) {
    const product = productsDB.all.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    showNotification('Добавлено в корзину!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
    showNotification('Удалено из корзины');
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            if (window.location.pathname.includes('cart.html')) {
                renderCart();
            }
        }
    }
}

function clearCart() {
    if (confirm('Очистить всю корзину?')) {
        cart = [];
        saveCart();
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
        showNotification('Корзина очищена');
    }
}

function showNotification(message) {
    let notif = document.createElement('div');
    notif.textContent = message;
    notif.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#00FAEA;color:#1f1f1f;padding:12px 24px;border-radius:40px;font-weight:bold;z-index:1000;box-shadow:0 4px 15px rgba(0,0,0,0.2);';
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

function renderCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:40px;">Корзина пуста<br>👛<br><a href="catalog.html" style="color:#00FAEA;">Перейти в каталог</a></div>';
        document.getElementById('totalPrice').textContent = '0 ₽';
        return;
    }
    
    container.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price} ₽</div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });
    
    document.getElementById('totalPrice').textContent = total + ' ₽';
}

function renderProductCard(product) {
    const imageHtml = product.hasImage && product.image 
        ? `<img src="${product.image}" alt="${product.name}">`
        : `<div class="img-placeholder">🍰</div>`;
    
    return `
        <div class="card" data-id="${product.id}" data-category="${product.category}">
            ${imageHtml}
            <h4>${product.name}</h4>
            <p class="price">${product.price} ₽</p>
            <button class="add-cart" onclick="addToCart(${product.id})">В Корзину</button>
        </div>
    `;
}

function loadHomePage() {
    const popularContainer = document.getElementById('popularProducts');
    if (popularContainer) {
        popularContainer.innerHTML = productsDB.popular.map(p => renderProductCard(p)).join('');
    }
    updateCartCount();
}

function loadCatalogPage() {
    const container = document.getElementById('catalogProducts');
    if (!container) return;
    
    let activeCat = 'all';
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    if (catParam) activeCat = catParam;
    
    const filtered = activeCat === 'all' 
        ? productsDB.all 
        : productsDB.all.filter(p => p.category === activeCat);
    
    container.innerHTML = filtered.map(p => renderProductCard(p)).join('');
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.cat === activeCat) btn.classList.add('active');
        
        btn.onclick = () => {
            const newCat = btn.dataset.cat;
            window.history.pushState({}, '', `?cat=${newCat}`);
            loadCatalogPage();
        };
    });
    updateCartCount();
}

function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            if (cart.length === 0) {
                showNotification('Корзина пуста');
                return;
            }
            
            alert('Спасибо за заказ! 🎂\nНаш менеджер свяжется с вами.');
            cart = [];
            saveCart();
            renderCart();
            showNotification('Заказ оформлен!');
        };
    }
    
    const clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) {
        clearBtn.onclick = () => clearCart();
    }
}

function setupContactForm() {
    const form = document.getElementById('feedbackForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            alert('Сообщение отправлено! 📨\nМы ответим вам в ближайшее время.');
            form.reset();
        };
    }
}
function saveAccount() {
    const name = document.getElementById('userName')?.value;
    const email = document.getElementById('userEmail')?.value;
    const phone = document.getElementById('userPhone')?.value;
    const address = document.getElementById('userAddress')?.value;
    
    if (name) account.name = name;
    if (email) account.email = email;
    if (phone) account.phone = phone;
    if (address) account.address = address;
    
    localStorage.setItem('bimboAccount', JSON.stringify(account));
    showNotification('Данные сохранены!');
}

function logout() {
    account = { name: "Гость", email: "guest@example.com", phone: "", address: "" };
    localStorage.setItem('bimboAccount', JSON.stringify(account));
    
    if (document.getElementById('userName')) {
        document.getElementById('userName').value = account.name;
        document.getElementById('userEmail').value = account.email;
        document.getElementById('userPhone').value = account.phone;
        document.getElementById('userAddress').value = account.address;
    }
    
    showNotification('Вы вышли из аккаунта');
}

function loadAccountPage() {
    if (document.getElementById('userName')) {
        document.getElementById('userName').value = account.name;
        document.getElementById('userEmail').value = account.email;
        document.getElementById('userPhone').value = account.phone;
        document.getElementById('userAddress').value = account.address;
    }
    
    updateCartCount();
}

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/' || path === '') {
        loadHomePage();
    } else if (path.includes('catalog.html')) {
        loadCatalogPage();
    } else if (path.includes('cart.html')) {
        renderCart();
        setupCheckout();
    } else if (path.includes('contacts.html')) {
        setupContactForm();
    } else if (path.includes('account.html')) {
        loadAccountPage();
    }
    
    updateCartCount();
});