const form = document.querySelector("#payment-form");


const message = document.createElement("p");
message.style.color = "red";
form.appendChild(message);

form.addEventListener("submit", (e) => {
  e.preventDefault();                              

  const cart = getCart();


  if (cart.length === 0) {
    message.textContent = "سبد خرید شما خالی است و سفارشی ثبت نشد.";
    return;
  }

  
  let total = 0;
  const items = [];
  for (const item of cart) {
    total += item.price * item.qty;
    items.push({ name: item.name, qty: item.qty });   
  }


  const order = {
    id: new Date().getTime(),                      
    date: new Date().toLocaleDateString("fa-IR"),  
    items: items,
    total: total,                                  
  };

  
  const orders = getOrders();
  orders.push(order);
  saveOrders(orders);

  saveCart([]);                                    
  window.location.href = "success.html";         
});