// CoffeeTime - Cardápio Interativo Vanilla JS
// Design: Minimalismo Moderno com Tipografia Ousada

// Dados dos Produtos
const products = [
    // Cafés
    {
        id: 1,
        name: 'Espresso Clássico',
        description: 'Café puro e intenso, extraído na perfeição',
        price: 8.50,
        image: 'https://images-ext-1.discordapp.net/external/dYJmvCqCKhvxjHKr2l4zLzjL4GtY5DoH_2ur0shsYkw/https/www.mokasol.es/wp-content/uploads/2021/07/cafe-expreso-con-espuma-en-forma-de-corazon.jpg?format=webp',
        category: 'Café',
        ingredients: ['Café arábica premium', 'Água filtrada']
    },
    {
        id: 2,
        name: 'Cappuccino Cremoso',
        description: 'Espresso com leite vaporizado e espuma macia',
        price: 12.00,
        image: 'https://images-ext-1.discordapp.net/external/XAs_9tfKpN9uVvVH9n54Mq17-rwOTox-nkJTn9qyWyk/%3Fid%3DOIP.eOXqbIVvJgkdX46X_FvPagAAAA%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Café',
        ingredients: ['Espresso', 'Leite integral', 'Espuma de leite']
    },
    {
        id: 3,
        name: 'Latte Suave',
        description: 'Café suave com muito leite quente',
        price: 11.50,
        image: 'https://images-ext-1.discordapp.net/external/3lmpNROARgX5CVYxfCZZVfnY9bzVsW2U-PImNjBz0ug/%3Fid%3DOIP.zKf6u-GkZ-2iqThTa1v2pgHaHa%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Café',
        ingredients: ['Espresso', 'Leite integral']
    },
    {
        id: 4,
        name: 'Macchiato',
        description: 'Espresso marcado com espuma de leite',
        price: 10.00,
        image: 'https://images-ext-1.discordapp.net/external/jC-8zupVT4brp1Xu7zZmiKEIbLwYhNV_22XsXaHD_dE/%3Fid%3DOIP.rT-yA6yxqzXTgH-5F2lyTAHaE8%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Café',
        ingredients: ['Espresso', 'Espuma de leite']
    },
    // Bebidas Geladas
    {
        id: 5,
        name: 'Cold Brew',
        description: 'Café gelado extraído a frio por 12 horas',
        price: 13.00,
        image: 'https://images-ext-1.discordapp.net/external/PJc-nSg2pomDXH20vrAumZllTfGeUW3eg1g1rhoKkZI/%3Fid%3DOIP.9_fVUI93pTnUgsvTJbS7BgHaLH%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Bebidas Geladas',
        ingredients: ['Café moído grosso', 'Água filtrada', 'Gelo']
    },
    {
        id: 6,
        name: 'Iced Latte',
        description: 'Latte gelado refrescante e cremoso',
        price: 12.50,
        image: 'https://images-ext-1.discordapp.net/external/Co6LuOjTW0_xHbOGa-5PomvBtKaI1TfUe37beLJgKbQ/%3Fid%3DOIP.wb4ryQjc1VpT2Yb_LCSHkgHaLH%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Bebidas Geladas',
        ingredients: ['Espresso', 'Leite integral', 'Gelo']
    },
    {
        id: 7,
        name: 'Frappuccino Chocolate',
        description: 'Bebida gelada com chocolate e café',
        price: 14.00,
        image: 'https://images-ext-1.discordapp.net/external/cwR5fCy0d7kBDDBYesURyTTDQlpylfIbZ0JHOhS-GCs/%3Fid%3DOIP.CSa8zTdE5e5MXkgs1xoqHAHaHa%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Bebidas Geladas',
        ingredients: ['Café', 'Chocolate', 'Leite', 'Gelo']
    },
    // Doces
    {
        id: 8,
        name: 'Croissant Manteiga',
        description: 'Croissant crocante e amanteigado',
        price: 9.00,
        image: 'https://images-ext-1.discordapp.net/external/ZjhHhBnV-_Gx2zRruRqwrdk-clRBAPMgoYqsKLwDxs0/%3Fid%3DOIP.D_4ISHOH8VSKqlV5sEZLtQHaE8%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Doces',
        ingredients: ['Farinha', 'Manteiga', 'Sal']
    },
    {
        id: 9,
        name: 'Bolo de Chocolate',
        description: 'Fatia generosa de bolo de chocolate belga',
        price: 11.00,
        image: 'https://images-ext-1.discordapp.net/external/tt7F9emr4ZA2tmhZAegbjRWw4Fd37DfmM37Axy0Mh68/%3Fid%3DOIP.AP5_Uh5AFt3ycioN-GQsOwHaEp%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Doces',
        ingredients: ['Chocolate belga', 'Ovos', 'Farinha', 'Açúcar']
    },
    {
        id: 10,
        name: 'Macaron Sortido',
        description: 'Conjunto de 3 macarons em sabores variados',
        price: 10.50,
        image: 'https://images-ext-1.discordapp.net/external/R69PKgEasyiIiXErIXUqNF0pcLlDpg6OvMJ8mV-zAkg/%3Fid%3DOIP.NHPOyfe-REwpkh3eQ2_rMwHaHa%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp&width=400&height=210',
        category: 'Doces',
        ingredients: ['Amêndoa moída', 'Açúcar', 'Corantes naturais']
    },
    {
        id: 11,
        name: 'Cheesecake NY',
        description: 'Clássico cheesecake nova-iorquino',
        price: 12.50,
        image: 'https://images-ext-1.discordapp.net/external/ipU1CK4s6foYRYm809QKaVX455AJMq5_r_nGFcRPG-s/%3Fid%3DOIP.Y0-ld4ksP_ZxfdyMl6OW2QHaE8%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Doces',
        ingredients: ['Cream cheese', 'Biscoito', 'Ovos']
    },
    // Salgados
    {
        id: 12,
        name: 'Sanduíche Presunto e Queijo',
        description: 'Pão artesanal com presunto e queijo suíço',
        price: 13.50,
        image: 'https://images-ext-1.discordapp.net/external/qIXaf7OJtyZmaHpTDiEr1AU7L2Nv7nSEuFHKpqJ8N1Y/%3Fid%3DOIP.P5QT8__oMZ6CRbaUmNdncAHaE8%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Salgados',
        ingredients: ['Pão artesanal', 'Presunto', 'Queijo suíço']
    },
    {
        id: 13,
        name: 'Quiche Lorraine',
        description: 'Quiche tradicional com bacon e creme',
        price: 14.00,
        image: 'https://images-ext-1.discordapp.net/external/O_hPyXHafOgQm9d0pV4b-XbLU2xPvZgPVzc6Oz1pW9E/%3Fid%3DOIP.hVy6TF7FQPBXfqe5czTqFQHaE8%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Salgados',
        ingredients: ['Massa folhada', 'Bacon', 'Creme', 'Ovos']
    },
    {
        id: 14,
        name: 'Pão de Queijo',
        description: 'Pão de queijo quentinho e crocante',
        price: 7.50,
        image: 'https://images-ext-1.discordapp.net/external/L_JqjAujeNgkswEb8pb80UzXrpv76VDHueg9DpNO2Ns/%3Fid%3DOIP.ijnjfXWUWZutASYMz07taQHaE8%26w%3D600%26h%3D315%26c%3D0%26rs%3D1%26qlt%3D100%26cdv%3D1%26pid%3D16.1/http/www.bing.com/th?format=webp',
        category: 'Salgados',
        ingredients: ['Polvilho azedo', 'Queijo meia cura', 'Ovos']
    }
];

const categories = ['Todos', 'Café', 'Bebidas Geladas', 'Doces', 'Salgados'];

// Estado da Aplicação
let cart = [];
let selectedCategory = 'Todos';
let searchQuery = '';
let isDarkMode = false;
let selectedProduct = null;

// Elementos do DOM
const themeToggle = document.getElementById('themeToggle');
const cartButton = document.getElementById('cartButton');
const cartBadge = document.getElementById('cartBadge');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.getElementById('categoryFilters');
const productGrid = document.getElementById('productGrid');
const productModal = document.getElementById('productModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartContent = document.getElementById('cartContent');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');
const dailySuggestion = document.getElementById('dailySuggestion');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    renderCategories();
    renderProducts();
    renderDailySuggestion();
    setupEventListeners();
});

// Tema Escuro/Claro
function loadTheme() {
    const savedTheme = localStorage.getItem('coffeetime-theme');
    if (savedTheme === 'dark') {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
        updateThemeIcon();
    }
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('coffeetime-theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('coffeetime-theme', 'light');
    }
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (isDarkMode) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Categorias
function renderCategories() {
    categoryFilters.innerHTML = categories.map(category => `
        <button class="filter-btn ${category === selectedCategory ? 'active' : ''}" data-category="${category}">
            ${category}
        </button>
    `).join('');

    categoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            selectedCategory = e.target.dataset.category;
            renderCategories();
            renderProducts();
        });
    });
}

// Sugestão do Dia
function renderDailySuggestion() {
    const today = new Date().toDateString();
    const seed = today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const suggestion = products[seed % products.length];

    document.getElementById('suggestionImage').src = suggestion.image;
    document.getElementById('suggestionImage').alt = suggestion.name;
    document.getElementById('suggestionName').textContent = suggestion.name;
    document.getElementById('suggestionDesc').textContent = suggestion.description;
    document.getElementById('suggestionPrice').textContent = `R$ ${suggestion.price.toFixed(2)}`;

    document.getElementById('suggestionBtn').addEventListener('click', () => {
        addToCart(suggestion);
    });
}

// Produtos
function renderProducts() {
    const filtered = products.filter(product => {
        const matchCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
        const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = '<div class="empty-state"><p>Nenhum produto encontrado</p></div>';
        return;
    }

    productGrid.innerHTML = filtered.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-content">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="price">R$ ${product.price.toFixed(2)}</span>
                    <button class="btn-primary add-to-cart-btn" data-product-id="${product.id}">
                        Adicionar
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Event listeners para cards
    productGrid.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart-btn')) {
                const productId = parseInt(card.dataset.productId);
                openProductModal(productId);
            }
        });
    });

    productGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            const product = products.find(p => p.id === productId);
            addToCart(product);
        });
    });
}

// Modal de Produto
function openProductModal(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (!selectedProduct) return;

    document.getElementById('modalImage').src = selectedProduct.image;
    document.getElementById('modalImage').alt = selectedProduct.name;
    document.getElementById('modalName').textContent = selectedProduct.name;
    document.getElementById('modalDesc').textContent = selectedProduct.description;
    document.getElementById('modalPrice').textContent = `R$ ${selectedProduct.price.toFixed(2)}`;

    const ingredientsDiv = document.getElementById('modalIngredients');
    if (selectedProduct.ingredients && selectedProduct.ingredients.length > 0) {
        ingredientsDiv.innerHTML = `
            <h4>Ingredientes:</h4>
            <ul>
                ${selectedProduct.ingredients.map(ing => `<li>• ${ing}</li>`).join('')}
            </ul>
        `;
    } else {
        ingredientsDiv.innerHTML = '';
    }

    productModal.classList.add('active');
}

function closeProductModal() {
    productModal.classList.remove('active');
    selectedProduct = null;
}

// Carrinho
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartBadge();
    showNotification(`${product.name} adicionado ao pedido!`);
    closeProductModal();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartBadge();
    renderCartContent();
}

function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        renderCartContent();
    }
}

function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = count;
}

function renderCartContent() {
    if (cart.length === 0) {
        cartContent.innerHTML = '<div class="cart-empty"><p>Seu carrinho está vazio</p></div>';
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = 5.00;

    cartContent.innerHTML = `
        <div class="cart-items">
            ${cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn" data-product-id="${item.id}" data-action="decrease">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-qty">${item.quantity}</span>
                        <button class="cart-qty-btn" data-product-id="${item.id}" data-action="increase">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="cart-remove-btn" data-product-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="cart-summary">
            <div class="cart-summary-row">
                <span>Subtotal:</span>
                <span>R$ ${total.toFixed(2)}</span>
            </div>
            <div class="cart-summary-row">
                <span>Entrega:</span>
                <span>R$ ${delivery.toFixed(2)}</span>
            </div>
            <div class="cart-summary-total">
                <span>Total:</span>
                <span>R$ ${(total + delivery).toFixed(2)}</span>
            </div>
            <button class="cart-checkout">Finalizar Pedido</button>
        </div>
    `;

    // Event listeners para controles do carrinho
    cartContent.querySelectorAll('.cart-qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.productId);
            const action = btn.dataset.action;
            const item = cart.find(i => i.id === productId);

            if (action === 'increase') {
                updateQuantity(productId, item.quantity + 1);
            } else {
                updateQuantity(productId, item.quantity - 1);
            }
        });
    });

    cartContent.querySelectorAll('.cart-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.productId);
            removeFromCart(productId);
        });
    });

    cartContent.querySelector('.cart-checkout').addEventListener('click', () => {
        alert('Pedido finalizado! Obrigado por escolher CoffeeTime ☕');
        cart = [];
        updateCartBadge();
        renderCartContent();
        closeCart();
    });
}

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    renderCartContent();
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// Notificação
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('active');
    setTimeout(() => {
        notification.classList.remove('active');
    }, 2000);
}

// Event Listeners
function setupEventListeners() {
    themeToggle.addEventListener('click', toggleTheme);
    cartButton.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
}