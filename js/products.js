
const getProduct = (card) => {
  return {
    id: Number(card.getAttribute("data-id")),
    name: card.getAttribute("data-name"),
    price: Number(card.getAttribute("data-price")),
    image: card.querySelector("img").getAttribute("src"),
    description: card.querySelector("p").textContent,   
  };
};


const cards = document.querySelectorAll(".product-card");

for (const card of cards) {

  const btn = card.querySelector("button");
  btn.addEventListener("click", () => {
    addProduct(getProduct(card), 1);
  });


  const links = card.querySelectorAll("a");
  for (const link of links) {
    link.addEventListener("click", () => {
      saveSelectedProduct(getProduct(card));
    });
  }
}
// کادر جستجو فقط در صفحهٔ محصولات هست؛ در بقیهٔ صفحه‌ها این بخش اجرا نمی‌شود
const searchInput = document.querySelector("#search");

if (searchInput !== null) {
  const grid = document.querySelector(".products-grid");

  // پیام «یافت نشد»: ساخته می‌شود ولی پنهان است
  const notFound = document.createElement("p");
  notFound.textContent = "محصولی یافت نشد.";
  notFound.classList.add("hidden");
  grid.parentElement.appendChild(notFound);        // زیر شبکهٔ محصولات

  // نمایش یا پنهان کردن کارت‌ها بر اساس متن جستجو
  const searchProducts = () => {
    const text = searchInput.value.trim().toLowerCase();   // حذف فاصله‌ها و کوچک کردن حروف
    let count = 0;                                         // تعداد کارت‌های پیداشده

    for (const card of cards) {
      const name = card.getAttribute("data-name").toLowerCase();
      if (name.includes(text)) {
        card.classList.remove("hidden");                   // نام شامل متن است: نمایش
        count += 1;
      } else {
        card.classList.add("hidden");                      // نیست: پنهان
      }
    }

    // اگر هیچ کارتی پیدا نشد، پیام نمایش داده می‌شود
    if (count === 0) {
      notFound.classList.remove("hidden");
    } else {
      notFound.classList.add("hidden");
    }
  };

  searchInput.addEventListener("input", searchProducts);   // با هر تایپ

  // دکمهٔ «جستجو» (المنت بعد از کادر) هم همین کار را می‌کند
  const searchBtn = searchInput.nextElementSibling;
  searchBtn.addEventListener("click", searchProducts);
}