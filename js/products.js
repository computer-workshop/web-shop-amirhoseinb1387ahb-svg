// خواندن اطلاعات یک کارت و اضافه کردن آن به سبد
const addToCart = (card) => {
  const id = Number(card.getAttribute("data-id"));        // متن را به عدد تبدیل می‌کنیم
  const name = card.getAttribute("data-name");
  const price = Number(card.getAttribute("data-price"));
  const image = card.querySelector("img").getAttribute("src");   // مسیر عکس همان کارت

  const cart = getCart();                                 // سبد فعلی از storage.js
  const found = cart.find((item) => item.id === id);      // آیا این محصول قبلاً در سبد هست؟

  if (found) {
    found.qty += 1;                                       // بوده: فقط تعداد یکی زیاد می‌شود
  } else {
    cart.push({ id: id, name: name, price: price, image: image, qty: 1 });   // نبوده: جدید اضافه می‌شود
  }

  saveCart(cart);                                         // ذخیره و به‌روز شدن عدد آیکن
};

// پیدا کردن همهٔ کارت‌ها
const cards = document.querySelectorAll(".product-card");

// برای هر کارت، دکمه‌اش را به تابع وصل می‌کنیم
for (const card of cards) {
  const btn = card.querySelector("button");               // دکمهٔ داخل همین کارت
  btn.addEventListener("click", () => {
    addToCart(card);                                      // کارتِ همین دکمه را می‌فرستیم
  });
}