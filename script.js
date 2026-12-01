const products = [
    {id: 1, name: "Atomic Habits", category: "Books", price: 450, image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"},
    {id: 2, name: "Headphones", category: "Electronics", price: 999, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"},
    {id: 3, name: "Smart Watch", category: "Electronics", price: 1499, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"},
    {id: 4, name: "Women's Handbag", category: "Fashion", price: 799, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"},
    {id: 5, name: "Skincare Set", category: "Beauty", price: 599, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"},
    {id: 6, name: "Home Decor", category: "Home", price: 699, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500"},
    {id: 7, name: "Ikigai", category: "Books", price: 299, image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"},
    {id: 8, name: "Running Shoes", category: "Fashion", price: 1299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"}
];

let cart = [];
let wishlist = [];

function displayProducts(items) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    items.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="wishlist-btn" onclick="addToWishlist(${product.id})">♡ Wishlist</button>
            </div>
        `;
    });
}

function filterProducts(category) {
    const filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

function searchProducts() {
    const query = document.getElementById("searchInput").value.toLowerCase();

    const results = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );

    displayProducts(results);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
    alert("Product added to cart!");
}

function updateCart() {
    const container = document.getElementById("cartContainer");
    let total = 0;

    container.innerHTML = "";

    cart.forEach((product, index) => {
        total += product.price;

        container.innerHTML += `
            <p>
                ${product.name} - ₹${product.price}
                <button onclick="removeFromCart(${index})">Remove</button>
            </p>
        `;
    });

    document.getElementById("cartCount").textContent = cart.length;
    document.getElementById("totalAmount").textContent = "Total: ₹" + total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function addToWishlist(id) {
    const product = products.find(p => p.id === id);

    if (!wishlist.some(item => item.id === id)) {
        wishlist.push(product);
    }

    displayWishlist();
}

function displayWishlist() {
    const container = document.getElementById("wishlistContainer");

    container.innerHTML = wishlist.length
        ? wishlist.map(p => `<p>${p.name} - ₹${p.price}</p>`).join("")
        : "Your wishlist is empty.";
}

function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    alert("This is a demo checkout. No real payment will be processed.");
}

displayProducts(products);
displayWishlist();
