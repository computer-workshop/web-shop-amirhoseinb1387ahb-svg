const ordersList = document.querySelector("#orders-list");
const ordersEmpty = document.querySelector("#orders-empty");

// بخش جدول (شمارهٔ ۱؛ بخش ۰ عنوان صفحه و بخش ۲ پیام خالی است)
const sections = document.querySelectorAll("main section");
const tableSection = sections[1];

const orders = getOrders();

// حلقه از آخر به اول، تا جدیدترین سفارش بالای جدول باشد
for (let i = orders.length - 1; i >= 0; i--) {
  const order = orders[i];

  // ساختن متن اقلام: "نام (۲ عدد)، نام دیگر (۱ عدد)"
  const parts = [];
  for (const item of order.items) {
    parts.push(`${item.name} (${item.qty} عدد)`);
  }
  const itemsText = parts.join("، ");

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${order.id}</td>
    <td>${order.date}</td>
    <td>${itemsText}</td>
    <td>${formatPrice(order.total)}</td>
  `;
  ordersList.appendChild(row);
}

// اگر سفارشی نبود: پیام نمایش داده می‌شود و جدول پنهان می‌شود
if (orders.length === 0) {
  ordersEmpty.style.display = "block";
  tableSection.style.display = "none";
} else {
  ordersEmpty.style.display = "none";
  tableSection.style.display = "block";
}