const product = getSelectedProduct();           // محصولی که روی کارتش کلیک شده

// اگر کسی مستقیم product.html را باز کند و محصولی انتخاب نشده باشد، صفحهٔ فاز اول می‌ماند
if (product !== null) {
  // بخش‌های صفحه (شماره‌گذاری از صفر): ۰ عنوان، ۱ تصویر و قیمت، ۲ توضیحات
  const sections = document.querySelectorAll("main section");
  const topSection = sections[0];
  const infoSection = sections[1];
  const descSection = sections[2];

  // پیدا کردن المنت‌هایی که باید پر شوند
  const title = topSection.querySelector("h1");
  const crumbs = topSection.querySelectorAll("span");   // دو تا "/" و بعد اسم محصول
  const image = infoSection.querySelector("img");
  const name = infoSection.querySelector("h2");
  const price = infoSection.querySelector("p");         // اولین p قیمت است
  const addLink = infoSection.querySelector("a");       // لینک افزودن به سبد
  const description = descSection.querySelector("p");
  const qtyInput = document.querySelector("#quantity-input");

  // پر کردن صفحه با اطلاعات محصول
  title.textContent = product.name;
  crumbs[2].textContent = product.name;
  image.setAttribute("src", product.image);
  image.setAttribute("alt", product.name);
  name.textContent = product.name;
  price.textContent = formatPrice(product.price);
  description.textContent = product.description;

  // دکمهٔ افزودن به سبد
  addLink.addEventListener("click", (e) => {
    e.preventDefault();                           // نرفتن به cart.html
    let qty = Number(qtyInput.value);             // تعداد از کادر تعداد
    if (qty < 1) {
      qty = 1;
    }
    addProduct(product, qty);
  });
}