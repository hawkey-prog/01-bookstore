/**
 * Книжный Клуб - Основной скрипт
 * Слайдер, мобильное меню, общие функции
 */

// Мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
            });
        });
    }
    
    // Инициализация слайдера на главной
    initHeroSlider();
});

// Слайдер на главной странице
function initHeroSlider() {
    const sliderContainer = document.getElementById('heroSlider');
    if (!sliderContainer) return;
    
    // Берём 3 книги с самым высоким рейтингом для слайдера
    const featuredBooks = [...books]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
    
    let currentSlide = 0;
    
    function renderSlide() {
        const book = featuredBooks[currentSlide];
        sliderContainer.innerHTML = `
            <div class="hero-slide active">
                <img src="https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg" 
                     alt="${book.title}"
                     onerror="this.src='https://via.placeholder.com/200x300?text=Книга'">
                <div class="hero-slide-content">
                    <h2>${book.title}</h2>
                    <p>${book.author}</p>
                    <p class="hero-price">${book.price} ₽</p>
                    <button class="btn btn-primary" onclick="addToCart(${book.id})">
                        🛒 В корзину
                    </button>
                </div>
            </div>
        `;
        
        // Точки навигации
        const dotsContainer = sliderContainer.querySelector('.hero-controls') || createDotsContainer();
        if (dotsContainer) {
            dotsContainer.innerHTML = featuredBooks.map((_, index) => 
                `<span class="hero-dot ${index === currentSlide ? 'active' : ''}" 
                      onclick="goToSlide(${index})"></span>`
            ).join('');
        }
    }
    
    function createDotsContainer() {
        const container = document.createElement('div');
        container.className = 'hero-controls';
        sliderContainer.appendChild(container);
        return container;
    }
    
    function goToSlide(index) {
        currentSlide = index;
        renderSlide();
    }
    
    // Автопереключение слайдов
    setInterval(() => {
        currentSlide = (currentSlide + 1) % featuredBooks.length;
        renderSlide();
    }, 5000);
    
    renderSlide();
}

// Создание карточки книги
function createBookCard(book) {
    return `
        <div class="book-card" onclick="window.location.href='product.html?id=${book.id}'">
            <div class="book-card-image">
                <img src="https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg"
                     alt="${book.title}"
                     onerror="this.src='https://via.placeholder.com/220x330?text=Книга'">
                <span class="book-card-badge">${book.genre}</span>
            </div>
            <div class="book-card-content">
                <h3 class="book-card-title">${book.title}</h3>
                <p class="book-card-author">${book.author}</p>
                <div class="book-card-rating">${getStars(book.rating)} ${book.rating}</div>
                <div class="book-card-footer">
                    <span class="book-card-price">${book.price} ₽</span>
                    <button class="btn-add-cart" onclick="event.stopPropagation(); event.preventDefault(); addToCart(${book.id}); return false;">
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Генерация звёзд рейтинга
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < fullStars; i++) stars += '⭐';
    if (hasHalf) stars += '½';
    return stars || '☆';
}

// Плавный скролл к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Отображение популярных книг на главной странице
function renderPopularBooks() {
    const container = document.getElementById('popularBooks');
    if (!container) return;
    
    // Берём 8 книг с самым высоким рейтингом
    const popularBooks = [...books]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
    
    container.innerHTML = popularBooks.map(book => createBookCard(book)).join('');
}

// Запуск отображения книг при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    renderPopularBooks();
});
