
    
        // Cart functionality
        let cart = [];
        const cartModal = document.getElementById('cart-modal');
        const cartToggle = document.getElementById('cart-toggle');
        const closeCart = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        const cartCountElement = document.querySelector('.cart-count');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const checkoutBtn = document.getElementById('checkout-btn');

        // Toggle cart modal
        cartToggle.addEventListener('click', () => {
            cartModal.style.display = 'block';
            updateCartDisplay();
        });

        closeCart.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });

        // Close cart when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });

        // Add to cart functionality
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.getAttribute('data-id');
                const productName = e.target.getAttribute('data-name');
                const productPrice = parseFloat(e.target.getAttribute('data-price'));
                const productImg = e.target.getAttribute('data-img');
                
                addToCart(productId, productName, productPrice, productImg);
                
                // Show a quick confirmation
                const originalText = e.target.innerHTML;
                e.target.innerHTML = '<i class="fas fa-check"></i> Added!';
                e.target.style.backgroundColor = '#27ae60';
                
                setTimeout(() => {
                    e.target.innerHTML = originalText;
                    e.target.style.backgroundColor = '';
                }, 1000);
            });
        });

        // Add item to cart
        function addToCart(id, name, price, img) {
            // Check if item already in cart
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    img: img,
                    quantity: 1
                });
            }
            
            updateCartCount();
            updateCartDisplay();
        }

        // Update cart count in header
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }

        // Update cart display
        function updateCartDisplay() {
            // Clear cart items
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                emptyCartMessage.style.display = 'block';
                cartTotalElement.textContent = '$0.00';
                return;
            }
            
            emptyCartMessage.style.display = 'none';
            
            // Add each item to cart display
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>$${item.price} x ${item.quantity}</p>
                        <p class="cart-item-price">$${itemTotal.toFixed(2)}</p>
                    </div>
                `;
                
                cartItemsContainer.appendChild(cartItemElement);
            });
            
            cartTotalElement.textContent = `$${total.toFixed(2)}`;
        }

        // Checkout button
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            alert(`Thank you for your order! Total: $${cartTotalElement.textContent.substring(1)}\n\nThis is a demo. In a real e-commerce site, you would be redirected to the checkout page.`);
            cart = [];
            updateCartCount();
            updateCartDisplay();
            cartModal.style.display = 'none';
        });

        // Newsletter form submission
        document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.querySelector('.newsletter-form input').value;
            alert(`Thank you for subscribing with email: ${email}`);
            document.querySelector('.newsletter-form input').value = '';
        });

        // Category cards interaction
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const category = card.querySelector('h3').textContent;
                alert(`You selected ${category} category. In a real site, this would navigate to the category page.`);
            });
        });

        // Initialize cart count on page load
        updateCartCount();

        // Example: Product filtering functionality you could add
const filterProducts = (category) => {
    // Filter products by category
    const allProducts = document.querySelectorAll('.product-card');
    allProducts.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
};

// Example: Product sorting
const sortProducts = (sortBy) => {
    // Sort products by price, rating, or name
    const productsContainer = document.querySelector('.products');
    const products = Array.from(productsContainer.children);
    
    products.sort((a, b) => {
        if (sortBy === 'price-low') {
            return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
        } else if (sortBy === 'price-high') {
            return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
        }
        return 0;
    });
    
    products.forEach(product => productsContainer.appendChild(product));
};
