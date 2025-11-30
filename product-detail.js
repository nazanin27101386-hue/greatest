document.addEventListener("DOMContentLoaded", function () {
    // کنترل تعداد
    const qtyDisplay = document.getElementById("qty");
    const plusBtn = document.getElementById("plus");
    const minusBtn = document.getElementById("minus");
  
    if (qtyDisplay && plusBtn && minusBtn) {
      let quantity = parseInt(qtyDisplay.textContent) || 1;
  
      plusBtn.addEventListener("click", () => {
        quantity++;
        qtyDisplay.textContent = quantity;
      });
  
      minusBtn.addEventListener("click", () => {
        if (quantity > 1) {
          quantity--;
          qtyDisplay.textContent = quantity;
        }
      });
    }
  
    // چرخش متن‌های تخفیف
    const offerEl = document.getElementById("offer-text");
    if (offerEl) {
      const offerMessages = [
        "ارسال رایگان برای سفارش‌های بالای ۴۰۰ هزار تومان",
        "۲۰٪ تخفیف برای اولین خرید!",
        "هدیه ویژه برای خریدهای بالای ۱ میلیون تومان"
      ];
      let offerIndex = 0;
      setInterval(() => {
        offerIndex = (offerIndex + 1) % offerMessages.length;
        offerEl.textContent = offerMessages[offerIndex];
      }, 4000);
    }
  
  // انتخاب رنگ
document.querySelectorAll('.color-circle').forEach(circle => {
  circle.addEventListener('click', () => {
    document.querySelectorAll('.color-circle').forEach(c => c.classList.remove('selected'));
    circle.classList.add('selected');
  });
});

// انتخاب سایز
document.querySelectorAll('.size-box').forEach(size => {
  size.addEventListener('click', () => {
    document.querySelectorAll('.size-box').forEach(s => s.classList.remove('selected'));
    size.classList.add('selected');
  });
});

  
    // دکمه سبد خرید
    const addToCartBtn = document.getElementById('addToCartBtn') || document.getElementById('add-to-cart');
    const messageBox = document.getElementById('messageBox');
    if (addToCartBtn && messageBox) {
      addToCartBtn.addEventListener('click', () => {
        if (!selectedColor || !selectedSize) {
          messageBox.textContent = "لطفا رنگ و سایز را انتخاب کنید!";
          messageBox.style.color = "#ff4444";
        } else {
          messageBox.textContent = `✅ محصول با رنگ ${selectedColor} و سایز ${selectedSize} به سبد خرید اضافه شد.`;
          messageBox.style.color = "#00cc88";
        }
      });
    }
  });


//همبرگر
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
const closeNav = document.getElementById('closeNav');

hamburgerBtn.addEventListener('click', () => {
  navMenu.classList.add('open');
});

closeNav.addEventListener('click', () => {
  navMenu.classList.remove('open');
});
document.getElementById("closeNav").addEventListener("click", () => {
  document.getElementById("navMenu").classList.remove("open");
});








//انتخاب عکس
  const images = [
    "../assets/images/product-detail/sh1.png",
    "../assets/images/product-detail/sh2.png",
    "../assets/images/product-detail/sh3.png",
    "../assets/images/product-detail/sh4.png",
  ];
  let currentIndex = 0;
  
  function openModal(index) {
    currentIndex = index;
    document.getElementById("modalImage").src = images[index];
    document.getElementById("modalGallery").classList.remove("hidden");
  }
  
  function closeModal() {
    document.getElementById("modalGallery").classList.add("hidden");
  }
  
  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById("modalImage").src = images[currentIndex];
  }
  
  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById("modalImage").src = images[currentIndex];
  }
  





  document.addEventListener("DOMContentLoaded", function() {
    // فعال‌سازی تب‌ها
    const tabButtons = document.querySelectorAll(".tab-buttons button");
    const tabPanels = document.querySelectorAll(".tab-panel");
  
    tabButtons.forEach(button => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-tab");
  
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabPanels.forEach(panel => panel.classList.remove("active"));
  
        button.classList.add("active");
        document.getElementById(target).classList.add("active");
      });
    });
  
    // اعتبارسنجی فرم دیدگاه
    const reviewForm = document.querySelector(".review-form");
    if (reviewForm) {
      reviewForm.addEventListener("submit", function(e) {
        const name = this.querySelector("input").value.trim();
        const comment = this.querySelector("textarea").value.trim();
  
        if (!name || !comment) {
          e.preventDefault();
          alert("لطفاً نام و نظر خود را وارد کنید.");
        }
      });
    }
  });
  

//اسکرول محصولات مشابه

  document.addEventListener("DOMContentLoaded", function () {
    const wrappers = document.querySelectorAll(".scroll-same-product-wrapper");

    wrappers.forEach((wrapper, index) => {
      const leftBtn = wrapper.parentElement.querySelector(".scroll-same-product.left");
      const rightBtn = wrapper.parentElement.querySelector(".scroll-same-product.right");

      const scrollAmount = 300; // مقدار اسکرول در هر کلیک

      if (leftBtn) {
        leftBtn.addEventListener("click", () => {
          wrapper.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });
      }

      if (rightBtn) {
        rightBtn.addEventListener("click", () => {
          wrapper.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });
      }
    });
  });





//محصولات داخل سبد خرید

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
}

let quantities = [2, 2];

function increaseQty(index) {
  quantities[index]++;
  updateQty(index);
}

function decreaseQty(index) {
  if (quantities[index] > 1) {
    quantities[index]--;
    updateQty(index);
  }
}

function updateQty(index) {
  document.getElementById(`qty${index}`).innerText = quantities[index];
  updateTotal();
}

function updateTotal() {
  let total = quantities.reduce((sum) => sum + 1130000, 0); // قیمت هر آیتم
  document.getElementById("cartTotal").innerText = total.toLocaleString("fa-IR") + " تومان";
}

//دکمه حذف محصول در سبد خرید
function removeItem(index) {
const cartItems = document.querySelectorAll(".cart-item");
if (cartItems[index]) {
  cartItems[index].remove();
  quantities[index] = 0; // حذف از آرایه تعداد
  updateTotal();
}
}
function toggleCart() {
document.getElementById("cartPanel").classList.toggle("open");
document.getElementById("cartOverlay").classList.toggle("active");
}



document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.querySelector(".search-input");
  const suggestionsList = document.getElementById("suggestionsList");
  const suggestOverlay = document.getElementById("suggestOverlay"); // تغییر نام متغیر
  const clearAll = document.querySelector(".clear-all");

  // باز کردن منوی ساجست
  searchInput.addEventListener("click", (e) => {
    e.stopPropagation();
    suggestionsList.classList.add("active");
    suggestOverlay.classList.add("active");
  });

  // بستن منو با کلیک بیرون
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      suggestionsList.classList.remove("active");
      suggestOverlay.classList.remove("active");
    }
  });

  // انتخاب آیتم‌ها از لیست‌های پیشنهادی
  document.querySelectorAll(".recent-list li, .popular-tags button").forEach(el => {
    el.addEventListener("click", () => {
      searchInput.value = el.textContent.trim();
      suggestionsList.classList.remove("active");
      suggestOverlay.classList.remove("active");
    });
  });

  // پاک کردن همه‌ی آیتم‌ها
  if (clearAll) {
    clearAll.addEventListener("click", () => {
      searchInput.value = "";
      suggestionsList.classList.remove("active");
      suggestOverlay.classList.remove("active");
    });
  }
});




  
//اسکرول کفش ها
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector('.shoe-scroll-container');
  const rightBtn = document.querySelector('.shoe-scroll-left');
  const leftBtn = document.querySelector('.shoe-scroll-right');
 

  if (!container || !leftBtn || !rightBtn) {
    console.error('یکی از عناصر پیدا نشد');
    return;
  }

  const scrollAmount = 300;

  leftBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
});




