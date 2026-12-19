// ساختن آبجکت محصول از روی اطلاعات کارت
const getProduct = (card) => {
  return {
    id: Number(card.getAttribute("data-id")),
    name: card.getAttribute("data-name"),
    price: Number(card.getAttribute("data-price")),
    image: card.querySelector("img").getAttribute("src"),
    description: card.querySelector("p").textContent,   // اولین p کارت، توضیح کوتاه است
  };
};

// پیدا کردن همهٔ کارت‌ها
const cards = document.querySelectorAll(".product-card");

for (const card of cards) {
  // دکمهٔ افزودن به سبد
  const btn = card.querySelector("button");
  btn.addEventListener("click", () => {
    addProduct(getProduct(card), 1);
  });

  // لینک‌های کارت (عکس و عنوان): قبل از رفتن به product.html، محصول ذخیره می‌شود
  const links = card.querySelectorAll("a");
  for (const link of links) {
    link.addEventListener("click", () => {
      saveSelectedProduct(getProduct(card));
    });
  }
}