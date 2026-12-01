let total = 0;
let count = 0;

function addToCart(book, price) {

    let cart = document.getElementById("cart-items");

    let item = document.createElement("li");

    item.textContent = book + " - ₹" + price;

    cart.appendChild(item);

    total += price;

    count++;

    document.getElementById("total").textContent = total;

    document.getElementById("cart-count").textContent = count;

    alert(book + " added to your cart!");
}


// BOOK SEARCH FUNCTION

document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let books = document.querySelectorAll(".book");

    books.forEach(function(book) {

        let bookName = book.querySelector("h3").textContent.toLowerCase();

        if (bookName.includes(searchValue)) {

            book.style.display = "block";

        } else {

            book.style.display = "none";

        }

    });

});
