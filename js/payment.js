const form = document.querySelector("#payment-form");

// جایی برای پیام خطا: یک p می‌سازیم و به آخر فرم اضافه می‌کنیم
const message = document.createElement("p");
message.style.color = "red";
form.appendChild(message);

form.addEventListener("submit", (e) => {
  e.preventDefault();                              // جلوگیری از رفتار پیش‌فرض فرم

  const cart = getCart();

  // اگر سبد خالی باشد، سفارشی ثبت نمی‌شود
  if (cart.length === 0) {
    message.textContent = "سبد خرید شما خالی است و سفارشی ثبت نشد.";
    return;
  }

  // محاسبهٔ مبلغ نهایی و ساختن فهرست اقلام
  let total = 0;
  const items = [];
  for (const item of cart) {
    total += item.price * item.qty;
    items.push({ name: item.name, qty: item.qty });   // فقط نام و تعداد
  }

  // ساختن سفارش
  const order = {
    id: new Date().getTime(),                      // شناسهٔ یکتا: زمان ثبت به میلی‌ثانیه
    date: new Date().toLocaleDateString("fa-IR"),  // تاریخ شمسی روز ثبت
    items: items,
    total: total,                                  // مبلغ نهایی در لحظهٔ ثبت
  };

  // افزودن به سفارش‌های قبلی و ذخیره
  const orders = getOrders();
  orders.push(order);
  saveOrders(orders);

  saveCart([]);                                    // خالی کردن سبد
  window.location.href = "success.html";           // رفتن به صفحهٔ موفقیت
});