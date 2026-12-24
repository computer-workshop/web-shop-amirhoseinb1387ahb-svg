const ordersList = document.querySelector("#orders-list");
const ordersEmpty = document.querySelector("#orders-empty");


const sections = document.querySelectorAll("main section");
const tableSection = sections[1];

const orders = getOrders();


for (let i = orders.length - 1; i >= 0; i--) {
  const order = orders[i];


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


if (orders.length === 0) {
  ordersEmpty.style.display = "block";
  tableSection.style.display = "none";
} else {
  ordersEmpty.style.display = "none";
  tableSection.style.display = "block";
}