/**
 * Книжный Клуб - Логика каталога и фильтров
 * Фильтрация, поиск, сортировка книг
 */

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация каталога
    renderCatalog(books);
    
    // Обработчики фильтров
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');
    const priceFilter = document.getElementById('priceFilter');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const sortFilter = document.getElementById('sortFilter');
    const resetBtn = document.getElementById('resetFilters');
    
    // Синхронизация ползунка и поля ввода цены
    if (priceRange && priceFilter) {
        priceRange.addEventListener('input', function() {
            priceFilter.value = this.value;
            if (priceValue) {
                priceValue.textContent = 'до ' + this.value + ' ₽';
            }
            applyFilters();
        });
        
        priceFilter.addEventListener('input', function() {
            priceRange.value = this.value || 2000;
            if (priceValue) {
                priceValue.textContent = 'до ' + (this.value || 2000) + ' ₽';
            }
            applyFilters();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    
    if (genreFilter) {
        genreFilter.addEventListener('change', applyFilters);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
    
    // Проверка URL параметров (для перехода из жанров)
    checkUrlParams();
});

// Применение всех фильтров
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const genreValue = document.getElementById('genreFilter').value;
    const priceValue = document.getElementById('priceFilter').value;
    const sortValue = document.getElementById('sortFilter').value;
    
    let filtered = [...books];
    
    // Поиск по названию и автору
    if (searchTerm) {
        filtered = filtered.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm)
        );
    }
    
    // Фильтр по жанру
    if (genreValue) {
        filtered = filtered.filter(book => book.genre === genreValue);
    }
    
    // Фильтр по цене
    if (priceValue) {
        const maxPrice = parseInt(priceValue);
        filtered = filtered.filter(book => book.price <= maxPrice);
    }
    
    // Сортировка
    filtered = sortBooks(filtered, sortValue);
    
    renderCatalog(filtered);
}

// Сортировка книг
function sortBooks(booksArray, sortType) {
    switch (sortType) {
        case 'price-asc':
            return booksArray.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return booksArray.sort((a, b) => b.price - a.price);
        case 'rating':
            return booksArray.sort((a, b) => b.rating - a.rating);
        case 'title':
            return booksArray.sort((a, b) => a.title.localeCompare(b.title));
        case 'popular':
        default:
            // По умолчанию сортируем по рейтингу и цене
            return booksArray.sort((a, b) => b.rating - a.rating);
    }
}

// Рендеринг каталога
function renderCatalog(booksArray) {
    const container = document.getElementById('catalogBooks');
    const countElement = document.getElementById('resultsCount');
    
    if (!container) return;
    
    if (booksArray.length === 0) {
        container.innerHTML = `
            <div class="empty-results">
                <p>😔 По вашему запросу ничего не найдено</p>
                <p>Попробуйте изменить параметры поиска</p>
            </div>
        `;
        if (countElement) {
            countElement.textContent = 'Найдено книг: 0';
        }
        return;
    }
    
    container.innerHTML = booksArray.map(book => createBookCard(book)).join('');
    
    if (countElement) {
        countElement.textContent = `Найдено книг: ${booksArray.length}`;
    }
}

// Сброс фильтров
function resetFilters() {
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');
    const priceFilter = document.getElementById('priceFilter');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const sortFilter = document.getElementById('sortFilter');
    
    if (searchInput) searchInput.value = '';
    if (genreFilter) genreFilter.value = '';
    if (priceFilter) priceFilter.value = '2000';
    if (priceRange) priceRange.value = '2000';
    if (priceValue) priceValue.textContent = 'до 2000 ₽';
    if (sortFilter) sortFilter.value = 'popular';
    
    applyFilters();
}

// Проверка URL параметров
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const genre = urlParams.get('genre');
    
    if (genre) {
        const genreSelect = document.getElementById('genreFilter');
        if (genreSelect) {
            genreSelect.value = genre;
            applyFilters();
        }
    }
}

// Стили для пустых результатов (добавляем динамически)
const style = document.createElement('style');
style.textContent = `
    .empty-results {
        text-align: center;
        padding: 60px 20px;
        color: #7f8c8d;
    }
    .empty-results p {
        margin-bottom: 10px;
    }
`;
document.head.appendChild(style);
