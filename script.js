const plusBtn = document.getElementById('plusBtn');
  const minusBtn = document.getElementById('minusBtn');
  const qty = document.getElementById('qty');
  const addBtn = document.getElementById('addBtn');
  const cartBtn = document.getElementById('cartBtn');
  const cartBox = document.getElementById('cartBox');
  const cartContent = document.getElementById('cartContent');
  const cartCount = document.getElementById('cartCount');
  const thumbs = document.querySelectorAll('.thumb');
  const mainImage = document.getElementById('mainImage');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeLightbox = document.getElementById('closeLightbox');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const closeMenu = document.getElementById('closeMenu');
  const mobilePrev = document.getElementById('mobilePrev');
  const mobileNext = document.getElementById('mobileNext');

  let quantity = 0;
  let currentImage = 1;

  function updateMainImage(){
  mainImage.src =
    './images/image-product-' + currentImage + '.jpg';
}

mobileNext.addEventListener('click', () => {

  currentImage++;

  if(currentImage > 4){
    currentImage = 1;
  }

  updateMainImage();
});-

mobilePrev.addEventListener('click', () => {

  currentImage--;

  if(currentImage < 1){
    currentImage = 4;
  }

  updateMainImage();
});

  menuBtn.addEventListener('click', () => {
  mobileMenu.classList.add('active');
  mobileOverlay.classList.add('active');
});

closeMenu.addEventListener('click', () => {
  mobileMenu.classList.remove('active');
  mobileOverlay.classList.remove('active');
});

mobileOverlay.addEventListener('click', () => {
  mobileMenu.classList.remove('active');
  mobileOverlay.classList.remove('active');
});

  plusBtn.addEventListener('click', () => {
    quantity++;
    qty.textContent = quantity;
  });

  minusBtn.addEventListener('click', () => {
    if(quantity > 0){
      quantity--;
      qty.textContent = quantity;
    }
  });

  cartBtn.addEventListener('click', () => {
    cartBox.classList.toggle('active');
  });

  thumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {

    thumbs.forEach(item => item.classList.remove('active'));
    thumb.classList.add('active');

    const id = thumb.dataset.id;

    currentImage = Number(id);

    mainImage.src = './images/image-product-' + id + '.jpg';
    });
  });

  mainImage.addEventListener('click', () => {
    lightbox.classList.add('active');

    lightboxImage.src =
        './images/image-product-' + currentImage + '.jpg';
  });

  closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  nextBtn.addEventListener('click', () => {

  currentImage++;

  if(currentImage > 4){
    currentImage = 1;
  }

  lightboxImage.src =
    './images/image-product-' + currentImage + '.jpg';
});

prevBtn.addEventListener('click', () => {

  currentImage--;

  if(currentImage < 1){
    currentImage = 4;
  }

  lightboxImage.src =
    './images/image-product-' + currentImage + '.jpg';
});

  addBtn.addEventListener('click', () => {
    if(quantity === 0) return;

    cartCount.style.display = 'block';
    cartCount.textContent = quantity;

    cartContent.innerHTML = `
      <div class="cart-item">
        <img src="./images/image-product-1-thumbnail.jpg" alt="thumb">

        <div>
          <p>Fall Limited Edition Sneakers</p>
          <p>$125 x ${quantity} <strong>$${125 * quantity}</strong></p>
        </div>

        <button id="deleteBtn">
          <img src="./images/icon-delete.svg" alt="delete">
        </button>
      </div>

      <button class="checkout">Checkout</button>
    `;

    document.getElementById('deleteBtn').addEventListener('click', () => {
      cartContent.innerHTML = '<p>Your cart is empty.</p>';
      cartCount.style.display = 'none';
    });
  });