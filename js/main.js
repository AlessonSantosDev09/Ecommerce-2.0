// Arquivo principal do e-commerce
class ECommerceApp {
    constructor() {
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.init();
    }

    init() {
        this.renderProducts();
        this.bindEvents();
        this.initializeComponents();
    }

    // Renderizar produtos
    renderProducts(productsToRender = null) {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        let products = productsToRender || this.getFilteredProducts();
        
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-search"></i>
                    <h3>Nenhum produto encontrado</h3>
                    <p>Tente ajustar os filtros ou buscar por outros termos.</p>
                </div>
            `;
            return;
        }

        productsGrid.innerHTML = products.map(product => `
            <div class="product-card" data-category="${product.category}">
                <img src="${product.image}" alt="${product.name}" class="product-image" onclick="openProductDetail(${product.id})">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-rating">
                        <div class="stars">
                            ${this.generateStars(product.rating)}
                        </div>
                        <span class="rating-text">(${product.reviews} avaliações)</span>
                    </div>
                    <div class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
                    <div class="product-actions">
                        <button class="btn-primary" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Adicionar
                        </button>
                        <button class="btn-icon" onclick="openProductDetail(${product.id})" title="Ver detalhes">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Gerar estrelas de avaliação
    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        let starsHTML = '';
        
        // Estrelas cheias
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star"></i>';
        }
        
        // Meia estrela
        if (hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        }
        
        // Estrelas vazias
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<i class="far fa-star"></i>';
        }
        
        return starsHTML;
    }

    // Obter produtos filtrados
    getFilteredProducts() {
        let products = getAllProducts();

        // Filtrar por categoria
        if (this.currentFilter !== 'all') {
            products = products.filter(product => product.category === this.currentFilter);
        }

        // Filtrar por busca
        if (this.searchQuery) {
            products = products.filter(product => 
                product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(this.searchQuery.toLowerCase())
            );
        }

        return products;
    }

    // Filtrar produtos por categoria
    filterProducts(category) {
        this.currentFilter = category;
        this.updateFilterButtons();
        this.renderProducts();
    }

    // Atualizar botões de filtro
    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === this.currentFilter) {
                btn.classList.add('active');
            }
        });
    }

    // Buscar produtos
    searchProducts(query) {
        this.searchQuery = query;
        this.renderProducts();
    }

    // Abrir detalhes do produto
    openProductDetail(productId) {
        const product = getProductById(productId);
        if (!product) return;

        const modal = document.getElementById('productModal');
        const content = document.getElementById('productDetailContent');
        
        if (!modal || !content) return;

        content.innerHTML = `
            <div class="product-detail">
                <div class="product-detail-image">
                    <img src="${product.image}" alt="${product.name}" style="width: 100%; max-width: 400px; border-radius: 0.5rem;">
                </div>
                <div class="product-detail-info">
                    <h2>${product.name}</h2>
                    <div class="product-rating" style="margin: 1rem 0;">
                        <div class="stars">
                            ${this.generateStars(product.rating)}
                        </div>
                        <span class="rating-text">(${product.reviews} avaliações)</span>
                    </div>
                    <p class="product-description" style="margin-bottom: 1rem;">${product.description}</p>
                    <div class="product-price" style="font-size: 2rem; margin-bottom: 1rem;">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
                    
                    ${product.sizes ? `
                        <div class="product-options" style="margin-bottom: 1rem;">
                            <label>Tamanho:</label>
                            <div class="size-options" style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                                ${product.sizes.map(size => `
                                    <button class="size-btn" data-size="${size}" style="padding: 0.5rem 1rem; border: 1px solid #ccc; background: white; cursor: pointer; border-radius: 0.25rem;">
                                        ${size}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    ${product.colors ? `
                        <div class="product-options" style="margin-bottom: 1rem;">
                            <label>Cor:</label>
                            <div class="color-options" style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                                ${product.colors.map(color => `
                                    <button class="color-btn" data-color="${color}" style="padding: 0.5rem 1rem; border: 1px solid #ccc; background: white; cursor: pointer; border-radius: 0.25rem;">
                                        ${color}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="quantity-selector" style="margin-bottom: 1.5rem;">
                        <label>Quantidade:</label>
                        <div class="quantity-controls" style="margin-top: 0.5rem;">
                            <button class="quantity-btn" onclick="changeDetailQuantity(-1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" id="detailQuantity" class="quantity-input" value="1" min="1">
                            <button class="quantity-btn" onclick="changeDetailQuantity(1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="product-actions">
                        <button class="btn-primary" onclick="addToCartFromDetail(${product.id})" style="width: 100%; padding: 1rem;">
                            <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Adicionar eventos para seleção de tamanho e cor
        this.bindProductDetailEvents();
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Vincular eventos dos detalhes do produto
    bindProductDetailEvents() {
        // Seleção de tamanho
        const sizeButtons = document.querySelectorAll('.size-btn');
        sizeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeButtons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                btn.style.background = 'var(--primary-color)';
                btn.style.color = 'white';
            });
        });

        // Seleção de cor
        const colorButtons = document.querySelectorAll('.color-btn');
        colorButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                colorButtons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                btn.style.background = 'var(--primary-color)';
                btn.style.color = 'white';
            });
        });
    }

    // Fechar modal de produto
    closeProductModal() {
        const modal = document.getElementById('productModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // Vincular eventos
    bindEvents() {
        // Filtros de categoria
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterProducts(btn.dataset.category);
            });
        });

        // Busca
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.querySelector('.search-btn');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchProducts(e.target.value);
            });
            
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchProducts(e.target.value);
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const query = searchInput ? searchInput.value : '';
                this.searchProducts(query);
            });
        }

        // Fechar modal de produto
        const closeProductModal = document.getElementById('closeProductModal');
        if (closeProductModal) {
            closeProductModal.addEventListener('click', () => {
                this.closeProductModal();
            });
        }

        // Fechar modal clicando fora
        const productModal = document.getElementById('productModal');
        if (productModal) {
            productModal.addEventListener('click', (e) => {
                if (e.target === productModal) {
                    this.closeProductModal();
                }
            });
        }

        // Menu mobile
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        // Navegação suave
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    // Toggle menu mobile
    toggleMobileMenu() {
        const nav = document.querySelector('.nav');
        if (nav) {
            nav.classList.toggle('mobile-active');
        }
    }

    // Inicializar componentes
    initializeComponents() {
        // Adicionar classe de scroll ao header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Funções globais
function openProductDetail(productId) {
    app.openProductDetail(productId);
}

function addToCartFromDetail(productId) {
    const quantityInput = document.getElementById('detailQuantity');
    const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
    
    const selectedSize = document.querySelector('.size-btn.selected')?.dataset.size || null;
    const selectedColor = document.querySelector('.color-btn.selected')?.dataset.color || null;
    
    if (cart.addItem(productId, quantity, selectedSize, selectedColor)) {
        app.closeProductModal();
    }
}

function changeDetailQuantity(change) {
    const quantityInput = document.getElementById('detailQuantity');
    if (quantityInput) {
        const currentValue = parseInt(quantityInput.value);
        const newValue = Math.max(1, currentValue + change);
        quantityInput.value = newValue;
    }
}

function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Inicializar aplicação
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new ECommerceApp();
});

