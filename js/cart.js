/**
 * Книжный Клуб - Работа с корзиной
 * Функции для добавления, удаления, обновления товаров в корзине
 */

// Получение корзины из localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Сохранение корзины в localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Обновление счётчика корзины
function updateCartCount() {
    const cart = getCart();
    const countElements = document.querySelectorAll('#cartCount');
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    countElements.forEach(el => {
        el.textContent = totalCount;
    });
}

// Добавление товара в корзину
function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    const cart = getCart();
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            isbn: book.isbn,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showNotification('Товар добавлен в корзину');
}

// Удаление товара из корзины
function removeFromCart(bookId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== bookId);
    saveCart(cart);
    renderCart();
    showNotification('Товар удалён из корзины');
}

// Изменение количества товара
function updateQuantity(bookId, change) {
    const cart = getCart();
    const item = cart.find(item => item.id === bookId);
    
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(bookId);
        return;
    }
    
    saveCart(cart);
    renderCart();
}

// Очистка корзины
function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

// Рендеринг корзины
function renderCart() {
    const container = document.getElementById('cartContainer');
    if (!container) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h3>Ваша корзина пуста</h3>
                <p>Добавьте книги из каталога</p>
                <a href="catalog.html" class="btn btn-primary">Перейти в каталог</a>
            </div>
        `;
        return;
    }
    
    const itemsHtml = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="https://covers.openlibrary.org/b/isbn/${item.isbn}-M.jpg" 
                     alt="${item.title}"
                     onerror="this.src='https://via.placeholder.com/80x120?text=Книга'">
            </div>
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>${item.author}</p>
                <p>${item.price} ₽ / шт.</p>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-price">${item.price * item.quantity} ₽</div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Удалить">×</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    container.innerHTML = `
        <div class="cart-items">
            ${itemsHtml}
        </div>
        <div class="cart-summary">
            <div class="cart-summary-row">
                <span>Товары (${totalQty} шт.)</span>
                <span>${total} ₽</span>
            </div>
            <div class="cart-summary-row">
                <span>Доставка</span>
                <span>Бесплатно</span>
            </div>
            <div class="cart-summary-row total">
                <span>Итого</span>
                <span>${total} ₽</span>
            </div>
            <div class="cart-actions">
                <a href="catalog.html" class="btn btn-outline">Продолжить покупки</a>
                <a href="checkout.html" class="btn btn-primary">Оформить заказ</a>
            </div>
        </div>
    `;
}

// Показ уведомления
function showNotification(message) {
    // Удаляем существующие уведомления
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
