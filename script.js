<script>
        // Menu Data
        const menuItems = [
            {
                id: 1,
                name: "Truffle Arancini",
                category: "appetizers",
                price: 12.99,
                image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Crispy risotto balls with black truffle and mozzarella"
            },
            {
                id: 2,
                name: "Beef Carpaccio",
                category: "appetizers",
                price: 14.99,
                image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Thinly sliced beef with arugula, capers and parmesan"
            },
            {
                id: 3,
                name: "Grilled Octopus",
                category: "appetizers",
                price: 16.99,
                image: "https://images.unsplash.com/photo-1598514988255-8833099372f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Tender octopus with lemon, olive oil and herbs"
            },
            {
                id: 4,
                name: "Filet Mignon",
                category: "mains",
                price: 34.99,
                image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "8oz premium beef with red wine reduction and roasted vegetables"
            },
            {
                id: 5,
                name: "Lobster Risotto",
                category: "mains",
                price: 28.99,
                image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Creamy arborio rice with fresh lobster and saffron"
            },
            {
                id: 6,
                name: "Duck Confit",
                category: "mains",
                price: 26.99,
                image: "https://images.unsplash.com/photo-1598514988255-8833099372f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Slow-cooked duck leg with potato gratin and cherry sauce"
            },
            {
                id: 7,
                name: "Tiramisu",
                category: "desserts",
                price: 9.99,
                image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Classic Italian dessert with mascarpone and espresso"
            },
            {
                id: 8,
                name: "Chocolate Fondant",
                category: "desserts",
                price: 10.99,
                image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Warm chocolate cake with a molten center and vanilla ice cream"
            },
            {
                id: 9,
                name: "Wine Selection",
                category: "drinks",
                price: 8.99,
                image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Glass of our premium house red or white wine"
            },
            {
                id: 10,
                name: "Craft Cocktails",
                category: "drinks",
                price: 12.99,
                image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Handcrafted cocktails with premium spirits and fresh ingredients"
            }
        ];

        // Reviews Data
        const reviews = [
            {
                name: "Sarah Johnson",
                rating: 5,
                text: "The best dining experience I've had this year! The filet mignon was cooked to perfection and the service was exceptional.",
                avatar: "https://randomuser.me/api/portraits/women/44.jpg"
            },
            {
                name: "Michael Chen",
                rating: 5,
                text: "Absolutely phenomenal! Every dish was a work of art. The lobster risotto is a must-try. Will definitely be returning soon.",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
                name: "Emily Rodriguez",
                rating: 4,
                text: "Wonderful atmosphere and delicious food. The truffle arancini were incredible. Only wish the dessert portions were a bit larger.",
                avatar: "https://randomuser.me/api/portraits/women/68.jpg"
            }
        ];

        // Cart functionality
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const cartCount = document.querySelector('.cart-count');
        const cartItemsContainer = document.querySelector('.cart-items');
        const totalPriceElement = document.getElementById('total-price');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderMenuItems();
            renderReviews();
            updateCartDisplay();
            setupEventListeners();
        });

        // Render menu items
        function renderMenuItems() {
            const menuGrid = document.querySelector('.menu-grid');
            menuGrid.innerHTML = '';
            
            menuItems.forEach(item => {
                const menuItemElement = document.createElement('div');
                menuItemElement.classList.add('menu-item');
                menuItemElement.setAttribute('data-category', item.category);
                
                menuItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="menu-item-img">
                    <div class="menu-item-content">
                        <div class="menu-item-title">
                            <h3>${item.name}</h3>
                            <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                        </div>
                        <p class="menu-item-desc">${item.description}</p>
                        <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                    </div>
                `;
                
                menuGrid.appendChild(menuItemElement);
            });
        }

        // Render reviews
        function renderReviews() {
            const reviewsGrid = document.querySelector('.reviews-grid');
            reviewsGrid.innerHTML = '';
            
            reviews.forEach(review => {
                const reviewElement = document.createElement('div');
                reviewElement.classList.add('review-card');
                
                let stars = '';
                for (let i = 0; i < 5; i++) {
                    stars += i < review.rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
                }
                
                reviewElement.innerHTML = `
                    <div class="review-header">
                        <img src="${review.avatar}" alt="${review.name}" class="review-avatar">
                        <div class="review-info">
                            <h4>${review.name}</h4>
                            <div class="review-stars">${stars}</div>
                        </div>
                    </div>
                    <p class="review-text">"${review.text}"</p>
                `;
                
                reviewsGrid.appendChild(reviewElement);
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Menu filter buttons
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const filter = this.getAttribute('data-filter');
                    filterMenuItems(filter);
                });
            });
            
            // Add to cart buttons
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('add-to-cart')) {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(itemId);
                }
            });
            
            // Cart functionality
            document.getElementById('clear-cart').addEventListener('click', clearCart);
            document.getElementById('checkout').addEventListener('click', checkout);
            
            // Mobile menu toggle
            document.querySelector('.menu-toggle').addEventListener('click', function() {
                document.querySelector('.nav-links').classList.toggle('active');
            });
            
            // Contact form submission
            document.getElementById('contactForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            });
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        // Close mobile menu if open
                        document.querySelector('.nav-links').classList.remove('active');
                        
                        window.scrollTo({
                            top: targetElement.offsetTop - 70,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }


        function filterMenuItems(category) {
            const menuItems = document.querySelectorAll('.menu-item');
            
            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }


        function addToCart(itemId) {
            const item = menu