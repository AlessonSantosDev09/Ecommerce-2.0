// Sistema de Carrinho de Compras
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartUI();
        this.bindEvents();
    }

    // Carregar carrinho do localStorage
    loadCart() {
        const savedCart = localStorage.getItem('shopping-cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Salvar carrinho no localStorage
    saveCart() {
        localStorage.setItem('shopping-cart', JSON.stringify(this.items));
    }

    // Adicionar produto ao carrinho
    addItem(productId, quantity = 1, selectedSize = null, selectedColor = null) {
        const product = getProductById(productId);
        if (!product) return false;

        const existingItemIndex = this.items.findIndex(item => 
            item.id === productId && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
        );

        if (existingItemIndex > -1) {
            this.items[existingItemIndex].quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity,
                
            });
        }

        this.saveCart();
        this.updateCartUI();
        this.showToast(`${product.name} adicionado ao carrinho!`);
        return true;
    }

    // Remover produto do carrinho
    removeItem(productId, selectedSize = null, selectedColor = null) {
        this.items = this.items.filter(item => 
            !(item.id === productId && 
              item.selectedSize === selectedSize && 
              item.selectedColor === selectedColor)
        );
        this.saveCart();
        this.updateCartUI();
    }

    // Atualizar quantidade de um item
    updateQuantity(productId, newQuantity, selectedSize = null, selectedColor = null) {
        const itemIndex = this.items.findIndex(item => 
            item.id === productId && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
        );

        if (itemIndex > -1) {
            if (newQuantity <= 0) {
                this.removeItem(productId, selectedSize, selectedColor);
            } else {
                this.items[itemIndex].quantity = newQuantity;
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    // Limpar carrinho
    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartUI();
        this.showToast('Carrinho limpo!');
    }

    // Calcular subtotal
    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Calcular frete (grátis para compras acima de R$ 100)
    getShipping() {
        const subtotal = this.getSubtotal();
        return subtotal >= 100 ? 0 : 0;
    }

    // Calcular total
    getTotal() {
        return this.getSubtotal() + this.getShipping();
    }

    // Obter quantidade total de itens
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Atualizar interface do carrinho
    updateCartUI() {
        this.updateCartCount();
        this.updateCartModal();
    }

    // Atualizar contador do carrinho
    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = this.getTotalItems();
        }
    }

    // Atualizar modal do carrinho
    updateCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartFooter = document.getElementById('cartFooter');

        if (!cartItems) return;

        if (this.items.length === 0) {
            cartItems.style.display = 'none';
            cartEmpty.style.display = 'block';
            cartFooter.style.display = 'none';
        } else {
            cartItems.style.display = 'block';
            cartEmpty.style.display = 'none';
            cartFooter.style.display = 'block';

            cartItems.innerHTML = this.items.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                        ${item.selectedSize ? `<div class="cart-item-size">Tamanho: ${item.selectedSize}</div>` : ''}
                        ${item.selectedColor ? `<div class="cart-item-color">Cor: ${item.selectedColor}</div>` : ''}
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1}, '${item.selectedSize}', '${item.selectedColor}')">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="quantity-input" value="${item.quantity}" 
                                   onchange="cart.updateQuantity(${item.id}, parseInt(this.value), '${item.selectedSize}', '${item.selectedColor}')"
                                   min="1">
                            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1}, '${item.selectedSize}', '${item.selectedColor}')">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <button class="remove-btn" onclick="cart.removeItem(${item.id}, '${item.selectedSize}', '${item.selectedColor}')" title="Remover item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');

            // Atualizar totais
            const subtotal = this.getSubtotal();
            const shipping = this.getShipping();
            const total = this.getTotal();

            document.getElementById('cartSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
            document.getElementById('cartShipping').textContent = shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`;
            document.getElementById('cartTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
        }
    }

    // Mostrar toast de notificação
    showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    // Vincular eventos
    bindEvents() {
        // Botão do carrinho
        const cartBtn = document.getElementById('cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => this.openCart());
        }

        // Fechar carrinho
        const closeCart = document.getElementById('closeCart');
        if (closeCart) {
            closeCart.addEventListener('click', () => this.closeCart());
        }

        // Fechar modal clicando fora
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    this.closeCart();
                }
            });
        }
    }

    // Abrir carrinho
    openCart() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Fechar carrinho
    closeCart() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // Finalizar compra
    checkout() {
        if (this.items.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        const total = this.getTotal();
        const itemsCount = this.getTotalItems();
        
        const whatsappNumber = "5511951766991"; // Número do WhatsApp com código do país
        const message = encodeURIComponent("Olá! Gostaria de finalizar meu pedido. Detalhes do pedido: Total de itens: " + itemsCount + ", Valor total: R$ " + total.toFixed(2).replace(".", ",") + ".");
        const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${message}`;

        window.open(whatsappURL, "_blank");
        this.clearCart();
        this.closeCart();
    }
}

// Funções globais para facilitar o uso
function addToCart(productId, quantity = 1) {
    return cart.addItem(productId, quantity);
}

function clearCart() {
    cart.clearCart();
}

function closeCart() {
    cart.closeCart();
}

function checkout() {
    cart.checkout();
}

// Inicializar carrinho quando a página carregar
let cart;
document.addEventListener('DOMContentLoaded', () => {
    cart = new ShoppingCart();
});

