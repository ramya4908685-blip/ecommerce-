// Function to simulate dynamic shopping cart incremental logic
let standardCount = 2;
function addToCart(productName) {
    // 1. Find the target badge element
    let cartBadge = document.getElementById('cart-count');
    
    if (cartBadge) {
        // 2. Increment the value and update the screen instantly
        standardCount++;
        cartBadge.innerText = standardCount;
    } else {
        console.log("Error: Could not find the element with id='cart-count'");
    }
    
    // 3. Show the pop-up alert message last
    setTimeout(() => {
        alert(`${productName} has been successfully added to your Cart.`);
    }, 100);
}
document.getElementById('product-search')?.addEventListener('input', function(e) {
    let query = e.target.value.toLowerCase().trim();
    let cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        let title = card.querySelector('h3')?.innerText.toLowerCase() || "";
        
        if (title.includes(query)) {
            card.classList.remove('hide-card'); // Show card
        } else {
            card.classList.add('hide-card');    // Hide card
        }
    });
});