// Cart functionality
let cart = [];
let addedItems = new Set(); // Track which items have been added

function addToCart(carName, price, button) {
    // Stop any default form submission behaviour
    if (button && button.type !== 'button') {
        button.setAttribute('type', 'button');
    }

    // Check if item is already in cart
    if (addedItems.has(carName)) {
        alert('Not Available - This item is already in your cart!');
        return;
    }

    // Add item to cart
    cart.push({ name: carName, price: price });
    addedItems.add(carName);

    // Update cart count
    updateCartCount();

    // Show success message
    alert(`${carName} has been added to your cart!`);

    // Change button appearance
    button.style.background = '#dc3545';
    button.innerHTML = '✓';
}

function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
    }
}

// Purchase processing function
function processPurchase(event, carName, price) {
    event.preventDefault(); // Prevent form from submitting

    const cardholderName = document.getElementById('cardholder-name').value;
    const cardNumber = document.getElementById('card-number').value;
    const expiryDate = document.getElementById('expiry-date').value;
    const cvv = document.getElementById('cvv').value;

    if (!cardholderName || !cardNumber || !expiryDate || !cvv) {
        alert('Please fill in all payment fields!');
        return;
    }

    alert(`✅ Purchase Successful!\n\nCar: ${carName}\nPrice: ${price.toLocaleString()}\n\nCard ending in: ${cardNumber.slice(-4)}\nCardholder: ${cardholderName}\n\nThank you for your purchase!`);

    event.target.reset();
    window.location.hash = '';
}

document.addEventListener('DOMContentLoaded', function() {
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    const expiryInput = document.getElementById('expiry-date');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
});
