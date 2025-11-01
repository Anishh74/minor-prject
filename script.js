let currentIndex = 0;
let images = document.querySelectorAll('.carousel-image'); setInterval(function() {
images[currentIndex].style.display = 'none'; currentIndex = (currentIndex + 1) % images.length; images[currentIndex].style.display = 'block';
}, 3000);



document.getElementById('generate-bill').addEventListener('click', function() { const priceSneakers = 1399; // Price of Cool Sneakers
 
const quantitySneakers = document.getElementById('quantity-1').value; const totalBill = (priceSneakers * quantitySneakers);

document.getElementById('total-bill').textContent = totalBill;


document.getElementById('sneakers-summary').textContent = quantitySneakers;


});


document.getElementById('generate-bill').addEventListener('click', function() { const priceSneakers = 1399; // Price of Cool Sneakers

const quantitySneakers = document.getElementById('quantity-1').value;


const totalBill = (priceSneakers * quantitySneakers) ;


document.getElementById('total-bill').textContent = totalBill;


document.getElementById('sneakers-summary').textContent = quantitySneakers;


document.getElementById('sneakers-order-summary').textContent = quantitySneakers; document.getElementById('order-total-bill').textContent = totalBill;
});


document.getElementById('proceed-to-payment').addEventListener('click', function() { alert('Proceeding to Payment Gateway...');
// You can integrate a real payment gateway here
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => { anchor.addEventListener('click', function(e) {
 
e.preventDefault(); document.querySelector(this.getAttribute('href')).scrollIntoView({
behavior: 'smooth'
});
});
});
