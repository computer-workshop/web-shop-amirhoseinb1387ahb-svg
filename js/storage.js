// ساختار سبد (کلید cart):
// [{ id: 1, name: "...", price: 180000, image: "images/...", qty: 2 }]
// ساختار سفارش‌ها (کلید orders):
// [{ id: 1731700000000, date: "1405/09/25", items: [{ name: "...", qty: 2 }], total: 360000 }]

// خواندن یک آرایه از localStorage با کلید مشخص
const readData = (key) => {
  try {
    const data = localStorage.getItem(key);   // متن ذخیره‌شده، یا null اگر چیزی نباشد
    if (data === null) {
      return [];                              // هنوز چیزی ذخیره نشده: آرایه خالی
    }
    return JSON.parse(data);                  // تبدیل متن به آرایه
  } catch (error) {
    return [];                                // اگر متن خراب بود، آرایه خالی
  }
};

// ذخیرهٔ یک آرایه در localStorage
const writeData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));   // تبدیل آرایه به متن و ذخیره
};

// خواندن سبد و سفارش‌ها
const getCart = () => readData("cart");
const getOrders = () => readData("orders");

// ذخیرهٔ سفارش‌ها
const saveOrders = (orders) => {
  writeData("orders", orders);
};

// عدد روی آیکن سبد را به‌روز می‌کند
const updateCartCount = () => {
  const cart = getCart();
  let count = 0;
  for (const item of cart) {
    count += item.qty;                        // جمع تعداد همهٔ محصول‌ها
  }
  const countEl = document.querySelector("#cart-count");
  countEl.textContent = count;                // نوشتن عدد داخل آیکن
};

// ذخیرهٔ سبد و به‌روز کردن عدد آیکن
const saveCart = (cart) => {
  writeData("cart", cart);
  updateCartCount();
};

// قیمت را با جداکننده و ارقام فارسی و کلمهٔ تومان برمی‌گرداند
const formatPrice = (price) => {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
};
// با باز شدن هر صفحه، عدد آیکن از روی سبد ذخیره‌شده پر می‌شود
updateCartCount();