// پیدا کردن المنت‌ها
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");

// بخش‌های صفحه (شماره‌گذاری از صفر: ۱ جدول اقلام است و ۴ خلاصهٔ سفارش)
const sections = document.querySelectorAll("main section");
const itemsSection = sections[1];
const summarySection = sections[4];

// هر ردیف خلاصه دو span دارد (اسم و مقدار)، پس مقدارها در ایندکس ۱ و ۳ و ۵ هستند
const summarySpans = summarySection.querySelectorAll("span");
summarySpans[3].textContent = "رایگان";        // هزینهٔ ارسال در محاسبه نمی‌آید
summarySpans[5].textContent = formatPrice(0);   // تخفیف در محاسبه نمی‌آید

// تعداد یک محصول را کم یا زیاد می‌کند (amount می‌شود 1 یا -1)
const changeQty = (id, amount) => {
  const cart = getCart();
  const item = cart.find((p) => p.id === id);   // محصولی که id آن را داریم
  item.qty += amount;
  if (item.qty < 1) {
    item.qty = 1;                               // تعداد هرگز کمتر از یک نمی‌شود
  }
  saveCart(cart);                               // ذخیره و به‌روز شدن عدد آیکن
  renderCart();                                 // ساخت دوبارهٔ جدول
};

// یک محصول را از سبد حذف می‌کند
const removeItem = (id) => {
  const cart = getCart();
  const newCart = cart.filter((p) => p.id !== id);   // همهٔ محصول‌ها به جز این یکی
  saveCart(newCart);
  renderCart();
};

// ساخت جدول از روی سبد ذخیره‌شده
const renderCart = () => {
  const cart = getCart();
  cartItems.innerHTML = "";                     // پاک کردن ردیف‌های قبلی
  let total = 0;

  for (const item of cart) {
    total += item.price * item.qty;             // جمع مبلغ کل

    const row = document.createElement("tr");   // یک ردیف جدید
    row.innerHTML = `
      <td>
        <a href="product.html">
          <img src="${item.image}" alt="${item.name}">
          <span>${item.name}</span>
        </a>
      </td>
      <td>${formatPrice(item.price)}</td>
      <td>
        <button type="button">-</button>
        <span>${item.qty}</span>
        <button type="button">+</button>
      </td>
      <td>${formatPrice(item.price * item.qty)}</td>
      <td><button type="button">حذف</button></td>
    `;

    // سه دکمهٔ همین ردیف: منفی، مثبت، حذف (به همین ترتیب)
    const buttons = row.querySelectorAll("button");
    buttons[0].addEventListener("click", () => {
      changeQty(item.id, -1);
    });
    buttons[1].addEventListener("click", () => {
      changeQty(item.id, 1);
    });
    buttons[2].addEventListener("click", () => {
      removeItem(item.id);
    });

    cartItems.appendChild(row);                 // اضافه کردن ردیف به جدول
  }

  // نوشتن جمع کل (مبلغ نهایی برابر جمع ردیف‌هاست)
  cartTotal.textContent = formatPrice(total);
  summarySpans[1].textContent = formatPrice(total);

  // حالت خالی: پیام نمایش داده می‌شود و جدول و خلاصه پنهان می‌شوند
  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    itemsSection.style.display = "none";
    summarySection.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    itemsSection.style.display = "block";
    summarySection.style.display = "block";
  }
};

// با باز شدن صفحه، سبد نمایش داده می‌شود
renderCart();