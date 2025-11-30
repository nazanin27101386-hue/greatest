document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.querySelector(".search-input");
  const suggestionsList = document.getElementById("suggestionsList");
  const suggestOverlay = document.getElementById("suggestOverlay");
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


//تعویض خودکار عکس

  document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".slide");
    let current = 0;

    function showNextSlide() {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }

    setInterval(showNextSlide, 5000); // هر ۵ ثانیه یک بار
  });








//هدر<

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
  


//حالت هاور عکس برای موبایل
  document.querySelectorAll('.product-image').forEach(function(imageBox) {
    imageBox.addEventListener('touchstart', function() {
      imageBox.querySelector('.img-front').style.opacity = '0';
      imageBox.querySelector('.img-hover').style.opacity = '1';
    });

    imageBox.addEventListener('touchend', function() {
      imageBox.querySelector('.img-front').style.opacity = '1';
      imageBox.querySelector('.img-hover').style.opacity = '0';
    });
  });


// انیمیشن کارت‌ها هنگام بارگذاری
window.addEventListener("load", function () {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${0.1 * index}s`;
    card.style.opacity = 0;
    card.style.animation = `fadeUp 0.6s ease-out forwards`;
  });
});

// اسکرول خودکار به انتهای لیست (در صورت وجود)
window.addEventListener("load", () => {
  const grid = document.querySelector(".product-grid");
  if (grid) {
    grid.scrollLeft = grid.scrollWidth;
  }
});

// کنترل اسکرول با دکمه‌ها
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector('.p-scroll-container');
  const leftBtn = document.querySelector('.scroll-btn.scroll-right');
  const rightBtn = document.querySelector('.scroll-btn.scroll-left');

  if (!container || !leftBtn || !rightBtn) {
    console.error('یکی از عناصر پیدا نشد: container یا دکمه‌ها');
    return;
  }

  const scrollAmount = 200;

  leftBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
});





 //دکمه اسکرول کفش 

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







document.addEventListener("DOMContentLoaded", () => {
  // استفاده از delegation برای کلیک روی دکمه‌ها
  document.body.addEventListener("click", (e) => {
    // افزایش تعداد
    if (e.target.matches("#plus")) {
      const qtyInput = document.querySelector("#qty");
      if (qtyInput) {
        qtyInput.value = parseInt(qtyInput.value || "0") + 1;
      }
    }

    // کاهش تعداد
    if (e.target.matches("#minus")) {
      const qtyInput = document.querySelector("#qty");
      if (qtyInput) {
        let current = parseInt(qtyInput.value || "0");
        qtyInput.value = current > 1 ? current - 1 : 1;
      }
    }

    // تغییر متن تخفیف یا اطلاعات خاص
    if (e.target.matches(".change-offer")) {
      const offer = document.querySelector("#offer-text");
      if (offer) {
        offer.textContent = "✨ محصول ویژه با تخفیف!";
      }
    }
  });

  // مثال: مقدار اولیه رو هم می‌تونیم تنظیم کنیم
  const qtyInput = document.querySelector("#qty");
  if (qtyInput) qtyInput.value = "1";
});


//برند ها
window.addEventListener("load", () => {
  // شرط فقط در عرض موبایل
  if (window.innerWidth <= 768) {
    const grid = document.querySelector(".product-grid");
    const items = grid?.querySelectorAll(".product-card");

    if (grid && items.length > 0) {
      const middleIndex = Math.floor(items.length / 2);
      const middleCard = items[middleIndex];

      const offsetLeft = middleCard.offsetLeft;
      const cardWidth = middleCard.offsetWidth;
      const containerWidth = grid.clientWidth;

      // محاسبه اسکرول به‌طوری که وسط‌ترین کارت بیاد وسط اسکرول
      const scrollTo = offsetLeft - (containerWidth / 2) + (cardWidth / 2);

      grid.scrollTo({
        left: scrollTo,
        behavior: "smooth" 
      });
    }
  }
});



function scrollToMiddleCard() {
  const wrapper = document.querySelector(".brand-grid-wrapper");
  const items = wrapper?.querySelectorAll(".brand-card");

  if (wrapper && items.length > 2) {
    const middleIndex = Math.floor(items.length / 2);
    const middleCard = items[middleIndex];

    const offsetLeft = middleCard.offsetLeft;
    const cardWidth = middleCard.offsetWidth;
    const scrollTo = offsetLeft - (window.innerWidth / 2) + (cardWidth / 2);

    wrapper.scrollTo({
      left: scrollTo,
      behavior: "smooth"
    });
  }
}

// اجرا در زمان بارگذاری
window.addEventListener("load", () => {
  if (window.innerWidth <= 768) {
    setTimeout(scrollToMiddleCard, 100);
  }
});

// اجرا در زمان ریسایز مرورگر
window.addEventListener("resize", () => {
  if (window.innerWidth <= 768) {
    scrollToMiddleCard();
  }
});



//تعویض عکس در سایت
  const products = [
    {
      image: "../assets/images/products/sh1.png",
      title: "کفش مدل نیو بالانس 530NewBalance 530",
      features: ["سفید", "پلاستیکی", "۵۰۰ گیگ"],
      priceOld: "۲۰۰,۰۰۰ تومان",
      priceNew: "۱۵۰,۰۰۰ تومان",
      satisfaction: "60%",
      rating: "4.5"
    },
    {
      image: "../assets/images/shoes/sh2.png",
      title: "کفش مدل نیو بالانس 530NewBalance 530",
      features: ["مشکی", "فلزی", "۱ ترابایت"],
      priceOld: "۳۰۰,۰۰۰ تومان",
      priceNew: "۲۵۰,۰۰۰ تومان",
      satisfaction: "75%",
      rating: "4.8"
    },
    {
      image: "../assets/images/shoes/sh9.png",
      title: "کفش مدل نیو بالانس 530NewBalance 530",
      features: ["خاکستری", "آلومینیومی", "رنگ"],
      priceOld: "۴۰۰,۰۰۰ تومان",
      priceNew: "۳۵۰,۰۰۰ تومان",
      satisfaction: "80%",
      rating: "4.9"
    },
    {
      image: "../assets/images/shoes/sh7.png",
      title: "کفش مدل نیو بالانس 530NewBalance 530",
      features: ["آبی", "سبک", "۲۵۶ گیگ SSD"],
      priceOld: "۲۵۰,۰۰۰ تومان",
      priceNew: "۲۲۰,۰۰۰ تومان",
      satisfaction: "70%",
      rating: "4.6"
    }
  ];

  let hoverTimeout;

  document.querySelectorAll('.thumbnail-gallery img').forEach((img, i) => {
    img.addEventListener('mouseenter', () => {
      hoverTimeout = setTimeout(() => {
        const nextIndex = (i + 1) % products.length;
        updateCard(nextIndex);
      }, 10000); // 👈 تأخیر 10 ثانیه‌ای
    });
  
    img.addEventListener('mouseleave', () => {
      clearTimeout(hoverTimeout); // 👈 اگر موس سریع خارج شد، تغییر نکنه
    });
  });
  


  let currentIndex = 0;

  function updateCard(index) {
    const thumbnails = document.querySelectorAll('.thumbnail-gallery img');
    thumbnails.forEach(img => img.classList.remove('selected-thumbnail'));
    thumbnails[index].classList.add('selected-thumbnail');

    const product = products[index];
    currentIndex = index;

    document.querySelector('.product-image img').src = product.image;
    document.querySelector('.product-details h2').textContent = product.title;

    const featuresList = document.querySelector('.features-list');
    featuresList.innerHTML = "";
    product.features.forEach(f => {
      const span = document.createElement("span");
      span.textContent = f;
      featuresList.appendChild(span);
    });

    document.querySelector('.old1-price').textContent = product.priceOld;
    document.querySelector('.new1-price').textContent = product.priceNew;
    document.querySelector('.circle-percent span').textContent = product.satisfaction;
    document.querySelector('.rating-star').textContent = `⭐امتیاز:${product.rating}`;
  }

  window.addEventListener("DOMContentLoaded", () => {
    updateCard(0); // انتخاب اولیه

    // تغییر خودکار هر ۵ ثانیه
    setInterval(() => {
      currentIndex = (currentIndex + 1) % products.length;
      updateCard(currentIndex);
    }, 5000); // 👈 این عدد رو تغییر بده برای زمان دلخواه

    // رفتن به محصول بعدی با هاور روی thumbnail
    document.querySelectorAll('.thumbnail-gallery img').forEach((img, i) => {
      img.addEventListener('mouseenter', () => {
        const nextIndex = (i + 1) % products.length;
        updateCard(nextIndex);
      });
    });
  });

  //اسکرول کیت های ورزشی 2
  
// کنترل اسکرول با دکمه‌ها
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector('.p-scroll-container1');
  const leftBtn = document.querySelector('.scroll-btn.scroll-right1');
  const rightBtn = document.querySelector('.scroll-btn.scroll-left1');

  if (!container || !leftBtn || !rightBtn) {
    console.error('یکی از عناصر پیدا نشد: container یا دکمه‌ها');
    return;
  }

  const scrollAmount = 200;

  leftBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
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




//باز و بسته شدن پنل فیلتر ها در حالت موبایل
function toggleFilterPanel() {
  document.getElementById('filterPanel').classList.toggle('active');
}

document.querySelectorAll('.accordion-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('active');
  });
});

  //منوی پائین سایت در حالت موبایل
  let lastScrollTop = 0;
  const buttonContainer = document.querySelector('.button-container');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
      // اسکرول به پایین
      buttonContainer.classList.remove('show');
      buttonContainer.classList.add('hide');
    } else {
      // اسکرول به بالا
      buttonContainer.classList.remove('hide');
      buttonContainer.classList.add('show');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // جلوگیری از مقدار منفی
  });
  
//اضافه کردن تعداد در سبد خرید
document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("plus") || e.target.classList.contains("minus")) {
      const wrapper = e.target.closest(".quantity-control-cart");
      const qtySpan = wrapper.querySelector(".qty");
      let current = parseInt(qtySpan.textContent || "0");

      if (e.target.classList.contains("plus")) {
        qtySpan.textContent = current + 1;
      }

      if (e.target.classList.contains("minus")) {
        qtySpan.textContent = current > 1 ? current - 1 : 1;
      }
    }
  });
});
//حذف محصولات در سبد خرید
document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    if (e.target.closest(".remove-btn-cart")) {
      const cartItem = e.target.closest(".cart-item");
      if (cartItem) {
        cartItem.remove();
      }
    }
  });
});


//ثبت رمز عبور

  function toggleVisibility(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
  }

  



//لایه تار کننده دسته بندی ها در حالت موبایل (وبلاگ ها)
  const toggleBtn = document.getElementById('sortToggle');
  const sortMenu = document.getElementById('sortMenu');
  const overlay = document.getElementById('overlay');

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sortMenu.style.display = 'block';
    overlay.style.display = 'block';
    setTimeout(() => {
      overlay.style.opacity = '1';
    }, 10);
  });

  overlay.addEventListener('click', () => {
    sortMenu.style.display = 'none';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 300);
  });

  document.addEventListener('click', (e) => {
    if (
      !sortMenu.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      sortMenu.style.display = 'none';
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.style.display = 'none';
      }, 300);
    }
  });




