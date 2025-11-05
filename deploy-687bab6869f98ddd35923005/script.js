document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value.trim();
    const email = this.querySelector('input[type="email"]').value.trim();
    const message = this.querySelector('textarea').value.trim();
    const formMessage = document.getElementById('formMessage');
    formMessage.style.color = 'red';

    if (!name || !email || !message) {
        formMessage.textContent = 'Please fill in all fields.';
        return;
    }
    // Simple email validation
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        return;
    }
    formMessage.style.color = 'green';
    formMessage.textContent = 'Thank you for contacting us!';
    this.reset();
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Product modal feature
document.querySelectorAll('.product-item').forEach(item => {
    item.addEventListener('click', function() {
        const images = this.getAttribute('data-images').split(',');
        let currentImgIndex = 0;
        // Example product specs (could be dynamic)
        const specs = this.getAttribute('data-specs') || "AI-powered, 12hr battery, 5kg payload";
        // Show loading spinner
        const spinner = document.createElement('div');
        spinner.className = 'modal-spinner';
        spinner.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(spinner);

        setTimeout(() => {
            spinner.remove();
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close-btn">&times;</span>
                    <h2>${this.querySelector('h3').textContent}</h2>
                    <div class="modal-slideshow">
                        <button class="slide-btn prev">&lt;</button>
                        <img id="mainModalImg" src="${images[0]}" style="width:200px;">
                        <button class="slide-btn next">&gt;</button>
                    </div>
                    <div class="modal-gallery">
                        ${images.map((img, i) => `<img src="${img}" class="${i===0?'active':''}">`).join('')}
                    </div>
                    <p>${this.querySelector('p').textContent}</p>
                    <ul class="spec-list">
                        ${specs.split(',').map(s => `<li>${s.trim()}</li>`).join('')}
                    </ul>
                    <button class="buy-btn">Buy Now</button>
                </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector('.close-btn').onclick = () => modal.remove();
            modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

            // Slideshow navigation
            modal.querySelector('.slide-btn.prev').onclick = function() {
                currentImgIndex = (currentImgIndex - 1 + images.length) % images.length;
                updateSlideshow();
            };
            modal.querySelector('.slide-btn.next').onclick = function() {
                currentImgIndex = (currentImgIndex + 1) % images.length;
                updateSlideshow();
            };
            function updateSlideshow() {
                modal.querySelector('#mainModalImg').src = images[currentImgIndex];
                modal.querySelectorAll('.modal-gallery img').forEach((img, i) => {
                    img.classList.toggle('active', i === currentImgIndex);
                });
            }
            modal.querySelectorAll('.modal-gallery img').forEach((thumb, i) => {
                thumb.onclick = function() {
                    currentImgIndex = i;
                    updateSlideshow();
                };
            });

            // Auto-slideshow
            let autoSlide = setInterval(() => {
                currentImgIndex = (currentImgIndex + 1) % images.length;
                updateSlideshow();
            }, 3000);
            modal.onmouseenter = () => clearInterval(autoSlide);
            modal.onmouseleave = () => {
                autoSlide = setInterval(() => {
                    currentImgIndex = (currentImgIndex + 1) % images.length;
                    updateSlideshow();
                }, 3000);
            };

            // Buy Now button
            modal.querySelector('.buy-btn').onclick = function() {
                alert('Thank you for your interest! Our team will contact you soon.');
                modal.remove();
            };
        }, 600); // Simulate loading
    });
});

// Show more products and scroll to products section when Products tab is clicked
document.querySelector('nav a[href="#products"]').addEventListener('click', function(e) {
    e.preventDefault();
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });

    // Reveal more products with animation
    const moreProducts = document.getElementById('moreProducts');
    moreProducts.style.display = 'block';
    setTimeout(() => {
        moreProducts.classList.add('show');
        attachProductModalListeners(); // Attach modal to new products
    }, 50);
});

// Attach modal functionality to all product items
function attachProductModalListeners() {
    document.querySelectorAll('.product-item').forEach(item => {
        item.onclick = function() {
            const images = this.getAttribute('data-images') ? this.getAttribute('data-images').split(',') : [this.querySelector('img').src];
            let currentImgIndex = 0;
            const specs = this.getAttribute('data-specs') || "AI-powered, 12hr battery, 5kg payload";
            const spinner = document.createElement('div');
            spinner.className = 'modal-spinner';
            spinner.innerHTML = '<div class="spinner"></div>';
            document.body.appendChild(spinner);

            setTimeout(() => {
                spinner.remove();
                const modal = document.createElement('div');
                modal.className = 'modal';
                modal.innerHTML = `
                    <div class="modal-content">
                        <span class="close-btn">&times;</span>
                        <h2>${this.querySelector('h3').textContent}</h2>
                        <div class="modal-slideshow">
                            <button class="slide-btn prev">&lt;</button>
                            <img id="mainModalImg" src="${images[0]}" style="width:200px;">
                            <button class="slide-btn next">&gt;</button>
                        </div>
                        <div class="modal-gallery">
                            ${images.map((img, i) => `<img src="${img}" class="${i===0?'active':''}">`).join('')}
                        </div>
                        <p>${this.querySelector('p').textContent}</p>
                        <ul class="spec-list">
                            ${specs.split(',').map(s => `<li>${s.trim()}</li>`).join('')}
                        </ul>
                        <button class="buy-btn">Buy Now</button>
                    </div>
                `;
                document.body.appendChild(modal);
                modal.querySelector('.close-btn').onclick = () => modal.remove();
                modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

                // Slideshow navigation
                modal.querySelector('.slide-btn.prev').onclick = function() {
                    currentImgIndex = (currentImgIndex - 1 + images.length) % images.length;
                    updateSlideshow();
                };
                modal.querySelector('.slide-btn.next').onclick = function() {
                    currentImgIndex = (currentImgIndex + 1) % images.length;
                    updateSlideshow();
                };
                function updateSlideshow() {
                    modal.querySelector('#mainModalImg').src = images[currentImgIndex];
                    modal.querySelectorAll('.modal-gallery img').forEach((img, i) => {
                        img.classList.toggle('active', i === currentImgIndex);
                    });
                }
                modal.querySelectorAll('.modal-gallery img').forEach((thumb, i) => {
                    thumb.onclick = function() {
                        currentImgIndex = i;
                        updateSlideshow();
                    };
                });

                // Auto-slideshow
                let autoSlide = setInterval(() => {
                    currentImgIndex = (currentImgIndex + 1) % images.length;
                    updateSlideshow();
                }, 3000);
                modal.onmouseenter = () => clearInterval(autoSlide);
                modal.onmouseleave = () => {
                    autoSlide = setInterval(() => {
                        currentImgIndex = (currentImgIndex + 1) % images.length;
                        updateSlideshow();
                    }, 3000);
                };

                // Buy Now button
                modal.querySelector('.buy-btn').onclick = function() {
                    alert('Thank you for your interest! Our team will contact you soon.');
                    modal.remove();
                };
            }, 600);
        };
    });
}

// Initial attach for products loaded at page start
attachProductModalListeners();

// Back to Top Button
const backToTop = document.createElement('button');
backToTop.textContent = '↑ Top';
backToTop.className = 'back-to-top';
backToTop.style.display = 'none';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
});
backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Animated counters for achievements
document.querySelectorAll('.counter').forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = Math.ceil(target / 60);

        if (count < target) {
            counter.innerText = count + increment;
            setTimeout(updateCount, 30);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
});

