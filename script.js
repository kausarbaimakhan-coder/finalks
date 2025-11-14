$(function() {
  if ($('#aboutForm').length) {
    const passwordStrengthText = $('#passwordStrength');

    
    function getPasswordStrength(password) {
      let strength = 0;
      if (password.length >= 8) {
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
      }
      return strength;
    }

    $('#userName').on('input', function() {
      if ($(this).val().trim().length >= 2) {
        setValid(this);
      } else {
        setInvalid(this);
      }
    });

    $('#userEmail').on('input', function() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test($(this).val().trim())) {
        setValid(this);
      } else {
        setInvalid(this);
      }
    });

    $('#password').on('input', function() {
      const val = $(this).val();
      const strength = getPasswordStrength(val);
      passwordStrengthText.removeClass('strength-weak strength-medium strength-strong');
      if (val.length === 0) {
        passwordStrengthText.text('Enter your password');
        setInvalid(this);
      } else if (strength === 1) {
        passwordStrengthText.text('Weak password').addClass('strength-weak');
        setInvalid(this);
      } else if (strength === 2) {
        passwordStrengthText.text('Medium strength password').addClass('strength-medium');
        setValid(this);
      } else if (strength === 3) {
        passwordStrengthText.text('Strong password').addClass('strength-strong');
        setValid(this);
      } else {
        setInvalid(this);
      }
      checkPasswordMatch();
    });

    $('#confirmPassword').on('input', checkPasswordMatch);
    function checkPasswordMatch() {
      const pwd = $('#password').val();
      const confirmPwd = $('#confirmPassword').val();
      if (confirmPwd.length > 0 && pwd === confirmPwd) {
        setValid('#confirmPassword');
      } else {
        setInvalid('#confirmPassword');
      }
    }

    $('#feedbackMessage').on('input', function() {
      if ($(this).val().trim().length >= 10) {
        setValid(this);
      } else {
        setInvalid(this);
      }
    });

    $('#aboutForm').on('submit', function(e) {
      e.preventDefault();
      let valid = true;

      $('#userName, #userEmail, #password, #confirmPassword, #feedbackMessage').each(function() {
        $(this).trigger('input');
        if ($(this).hasClass('is-invalid')) {
          valid = false;
        }
      });

      if (!valid) return false;

      alert('Thank you for your feedback!');
      this.reset();
      passwordStrengthText.text('Enter your password').removeClass('strength-weak strength-medium strength-strong');
      $('#aboutForm input, #aboutForm textarea').removeClass('is-valid is-invalid');
    });

    function setInvalid(element) {
      $(element).addClass('is-invalid').removeClass('is-valid');
    }
    function setValid(element) {
      $(element).addClass('is-valid').removeClass('is-invalid');
    }
  }


  $(window).scroll(() => {
    $('#scrollTopBtn').toggle($(window).scrollTop() > 300);
  });
  $('#scrollTopBtn').click(() => {
    $('html, body').animate({scrollTop: 0}, 600);
  });


  // Reviews
  if ($('#reviewsList').length) {
    const reviews = [
      { author: "Amina", stars: 5, text: "Everything is super delicious, very fast delivery!" },
      { author: "Leila", stars: 4, text: "No chemicals! The real butter tastes like my childhood." },
      { author: "Aida", stars: 5, text: "The best kurt in the city, great for home and picnic." },
      { author: "Ayazhan", stars: 5, text: "Ice cream is amazing, kids love it so much." }
    ];
    $('#reviewsList').empty();
    reviews.forEach((r, i) => {
      $('#reviewsList').append(`
        <div class="carousel-item${i===0?' active':''}">
          <div class="review-card">
            <div class="review-author">${r.author}</div>
            <div class="review-stars">${'★'.repeat(r.stars)}</div>
            <div class="review-text">${r.text}</div>
          </div>
        </div>
      `);
    });
  }
// Products page (fist searching)

$('#productSearch').on('input', function(){
  const query = $(this).val().toLowerCase();
  let firstVisibleProductKey = null;

  $('.product-card').each(function(){
    const name = $(this).find('.product-name').text().toLowerCase();
    if(name.includes(query)){
      $(this).show();
      if(firstVisibleProductKey === null) {
        firstVisibleProductKey = $(this).data('key');
      }
    } else {
      $(this).hide();
    }
  });


  if(firstVisibleProductKey) {
    showPanel(firstVisibleProductKey);
  } else {
    // Если ничего не найдено, можно очистить или скрыть панель
    $('#productPanel').hide();
  }
});

  const products = [
    { key:"icecream", name:"Ice Cream", desc:"Creamy homemade ice cream, no chemical additives.", price:500, image:"icecream.jpg", stars:5 },
    { key:"smetana", name:"Sour Cream", desc:"Classic sour cream, always fresh.", price:400, image:"smetana.jpg", stars:5 },
    { key:"butter", name:"Butter", desc:"Natural butter, made to GOST standards.", price:450, image:"butter.jpg", stars:5 },
    { key:"kurt", name:"Kurt", desc:"Traditional Kazakh kurt from fresh milk.", price:700, image:"kurt.jpg", stars:5 },
    { key:"cheese", name:"Cheese", desc:"Artisan cheese from local milk.", price:650, image:"cheese.jpg", stars:5 }
  ];


  let currentProductKey = "butter";
  let cart = [];


  let productToDeleteIndex = null;
  let tempProductToAdd = null;


  // Render product gallery cards with selection highlight
  function renderGallery() {
    $('#productGallery').empty();
    products.forEach(product => {
      const isSelected = product.key === currentProductKey;
      $('#productGallery').append(`
        <div class="product-card${isSelected ? ' selected' : ''}" data-key="${product.key}" tabindex="0" role="button" aria-pressed="${isSelected}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-name">${product.name}</div>
          <div class="product-price">${product.price} ₸</div>
        </div>
      `);
    });
  }


  // Show info panel for selected product
  function showPanel(key) {
    const prod = products.find(p => p.key === key);
    if(!prod) return;
    $('#panelImg').attr('src', prod.image).attr('alt', prod.name);
    $('#panelName').text(prod.name);
    $('#panelDesc').text(prod.desc);
    $('#panelPrice').text(prod.price);
    $('#panelStars').html('★'.repeat(prod.stars));
    $('#productPanel').fadeIn(160);
  }


  // Render highlighted selected product row in table
  function renderSelectedProductRow() {
    const prod = products.find(p => p.key === currentProductKey);
    if (!prod) return '';
    return `
      <tr style="font-weight:bold; background:#f5f1d0;">
        <td>${prod.name}</td>
        <td>${prod.desc}</td>
        <td>${prod.price} ₸</td>
        <td>${'★'.repeat(prod.stars)}</td>
        <td>Selected</td>
      </tr>
    `;
  }


  // Render all cart rows with quantity and delete button
  function renderCartRows() {
    return cart.map((item, index) => `
      <tr data-index="${index}">
        <td>${item.name}</td>
        <td>${item.desc}</td>
        <td>${item.price} ₸</td>
        <td>${'★'.repeat(item.stars)}</td>
        <td>
          <button class="btn-qty" data-action="decrease" data-index="${index}">-</button>
          <span class="quantity-value">${item.quantity}</span>
          <button class="btn-qty" data-action="increase" data-index="${index}">+</button>
        </td>
        <td>
          <button class="btn-delete-cart" data-index="${index}" aria-label="Delete ${item.name}">Delete</button>
        </td>
      </tr>
    `).join('');
  }


  // Calculate total price with quantities
  function calculateTotal() {
    let total = 0;
    if(currentProductKey) {
      const selectedProd = products.find(p => p.key === currentProductKey);
      if(selectedProd) total += selectedProd.price;
    }
    total += cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return total;
  }


  // Update entire product table html and total price
  function updateTable() {
    let tableHTML = renderSelectedProductRow() + renderCartRows();
    $('#productTableBody').html(tableHTML);
    $('#totalPrice').text(calculateTotal() + ' ₸');
  }
// Initial rendering
  renderGallery();
  showPanel(currentProductKey);
  updateTable();
  // Gallery product click
  $('#productGallery').on('click', '.product-card', function(){
    const key = $(this).data('key');
    if(key !== currentProductKey){
      currentProductKey = key;
      renderGallery();
      showPanel(key);
      updateTable();
    }
  });
// Add to cart modal popup open
  $('#addToCartBtn').click(function(){
    const productToAdd = products.find(p => p.key === currentProductKey);
    if(!productToAdd) return;
    $('#modalAddProductName').text(productToAdd.name);
    tempProductToAdd = productToAdd;
    const addModal = new bootstrap.Modal(document.getElementById('confirmAddModal'));
    addModal.show();
  });
 // Confirm add to cart modal button
  $('#modalConfirmAddBtn').click(function(){
    if(tempProductToAdd){
      let alreadyBoughtIndex = cart.findIndex(item => item.key === tempProductToAdd.key);
      if(alreadyBoughtIndex !== -1) {
        cart[alreadyBoughtIndex].quantity += 1;
      } else {
        cart.push({...tempProductToAdd, quantity: 1});
      }
      updateTable();
      tempProductToAdd = null;
      const addModalEl = document.getElementById('confirmAddModal');
      const addModalInstance = bootstrap.Modal.getInstance(addModalEl);
      if(addModalInstance) addModalInstance.hide();
    }
  });
  // Delete button click - open delete confirmation modal
  $('#productTableBody').on('click', '.btn-delete-cart', function(){
    productToDeleteIndex = $(this).data('index');
    const productName = cart[productToDeleteIndex].name;
    $('#modalDeleteProductName').text(productName);
    const deleteModal = new bootstrap.Modal(document.getElementById('confirmDeleteModal'));
    deleteModal.show();
  });


  // Confirm delete modal button
  $('#modalConfirmDeleteBtn').click(function(){
    if(productToDeleteIndex !== null) {
      cart.splice(productToDeleteIndex, 1);
      updateTable();
      productToDeleteIndex = null;
      const deleteModalEl = document.getElementById('confirmDeleteModal');
      const deleteModalInstance = bootstrap.Modal.getInstance(deleteModalEl);
      if(deleteModalInstance) deleteModalInstance.hide();
    }
  });
// Quantity increase/decrease buttons
  $('#productTableBody').on('click', '.btn-qty', function(){
    const idx = $(this).data('index');
    const action = $(this).data('action');
    if(action === 'increase'){
      cart[idx].quantity += 1;
    } else if(action === 'decrease'){
      if(cart[idx].quantity > 1){
        cart[idx].quantity -= 1;
      }
    }
    updateTable();
  });
});