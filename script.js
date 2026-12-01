let total = 0;

function addToCart(book, price) {

    let cart = document.getElementById("cart-items");

    let item = document.createElement("li");

    item.textContent = book + " - ₹" + price;

    cart.appendChild(item);

    total = total + price;

    document.getElementById("total").textContent = total;

    alert(book + " added to cart!");
}


// Search functionality

document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let books = document.querySelectorAll(".book");

    books.forEach(function(book) {

        let name = book.querySelector("h3").textContent.toLowerCase();

        if (name.includes(searchValue)) {
            book.style.display = "inline-block";
        } else {
            book.style.display = "none";
        }

    });

});
