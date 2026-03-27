document.addEventListener('DOMContentLoaded', () => {
    // Modal logic
    const modalOverlay = document.getElementById('authModal');
    
    function toggleModal(e) {
        if (e) e.preventDefault();
        modalOverlay.classList.toggle('active');
    }

    // Attach listeners dynamically, avoiding inline HTML handlers
    const authLinks = document.querySelectorAll('.auth-link');
    authLinks.forEach(link => {
        link.addEventListener('click', toggleModal);
    });

    const closeBtn = document.getElementById('closeModalBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => toggleModal());
    }

    // Close modal if clicked outside
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === this) {
                toggleModal();
            }
        });
    }

    // Mock Data
    const collections = [
        { title: "Newly Opened", img: "https://images.unsplash.com/photo-1549488344-c1fa890735ba?auto=format&fit=crop&w=400&q=80" },
        { title: "Best Pizza Places", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
        { title: "Top Cafes", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80" },
        { title: "Luxury Dining", img: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=400&q=80" }
    ];

    const restaurants = [
        { name: "La Pino'z Pizza", rating: 4.2, cuisine: "Pizza, Fast Food, Beverages", price: "$20 for one", time: "25 min", promo: "50% OFF", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80" },
        { name: "Burger King", rating: 4.0, cuisine: "Burger, Fast Food", price: "$10 for one", time: "20 min", promo: "FREE DELIVERY", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" },
        { name: "Sushi Samba", rating: 4.8, cuisine: "Sushi, Japanese, Asian", price: "$40 for one", time: "40 min", promo: "10% OFF", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80" },
        { name: "The Pasta House", rating: 4.5, cuisine: "Italian, Pasta, Desserts", price: "$25 for one", time: "30 min", promo: "PRO", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=400&q=80" },
        { name: "Starbucks", rating: 4.3, cuisine: "Cafe, Coffee, Bakery", price: "$15 for one", time: "15 min", promo: "", img: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=400&q=80" },
        { name: "Mumbai Spices", rating: 4.1, cuisine: "North Indian, Chinese", price: "$22 for one", time: "35 min", promo: "20% OFF", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80" },
        { name: "Taco Bell", rating: 3.9, cuisine: "Mexican, Fast Food", price: "$12 for one", time: "25 min", promo: "", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=400&q=80" },
        { name: "Green Salad Co.", rating: 4.6, cuisine: "Healthy Food, Salads", price: "$18 for one", time: "20 min", promo: "FREE DESSERT", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80" }
    ];

    const locations = [
        { name: "Manhattan", places: 1240 },
        { name: "Brooklyn", places: 850 },
        { name: "Queens", places: 620 },
        { name: "Bronx", places: 410 },
        { name: "Staten Island", places: 200 },
        { name: "Jersey City", places: 310 },
        { name: "Hoboken", places: 180 },
        { name: "Newark", places: 250 },
        { name: "See more", places: "" }
    ];

    const foodItems = [
        { name: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80" },
        { name: "Burger", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80" },
        { name: "Sushi", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=200&q=80" },
        { name: "Biryani", img: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?auto=format&fit=crop&w=200&q=80" },
        { name: "Pasta", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=200&q=80" },
        { name: "Salad", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80" },
        { name: "Coffee", img: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=200&q=80" },
        { name: "Dessert", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=200&q=80" }
    ];

    // Load Content
    // Render Food Items
    const foodEl = document.getElementById('food-items');
    if (foodEl) {
        foodEl.innerHTML = foodItems.map(f => `
            <div class="food-item-card">
                <img src="${f.img}" alt="${f.name}" class="food-item-img">
                <div class="food-item-name">${f.name}</div>
            </div>
        `).join('');
    }

    // Render Carousel
    const carouselEl = document.getElementById('carousel');
    if (carouselEl) {
        carouselEl.innerHTML = collections.map(c => `
            <div class="carousel-item">
                <img src="${c.img}" alt="${c.title}">
                <div class="carousel-title">${c.title}</div>
            </div>
        `).join('');
    }

    // Render Restaurants
    const gridEl = document.getElementById('restaurant-grid');
    if (gridEl) {
        gridEl.innerHTML = restaurants.map(r => `
            <div class="card">
                <img src="${r.img}" alt="${r.name}" class="card-img">
                ${r.promo ? `<div class="promo-badge">${r.promo}</div>` : ''}
                <div class="time-badge">${r.time}</div>
                <div class="card-body">
                    <div class="card-header">
                        <div class="card-title">${r.name}</div>
                        <div class="rating">${r.rating} <i class="fas fa-star rating-star"></i></div>
                    </div>
                    <div class="card-info">
                        <span class="cuisine">${r.cuisine}</span>
                        <span>${r.price}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render Locations
    const locEl = document.getElementById('locations-grid');
    if (locEl) {
        locEl.innerHTML = locations.map(l => `
            <div class="location-card">
                <div class="location-info">
                    <h3>${l.name}</h3>
                    ${l.places ? `<p>${l.places} places</p>` : ''}
                </div>
                <i class="fas ${l.name === 'See more' ? 'fa-chevron-down' : 'fa-chevron-right'} location-chevron"></i>
            </div>
        `).join('');
    }
});
