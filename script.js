
let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cart").innerText = cartCount;

    alert("Product added to cart successfully!");
}
