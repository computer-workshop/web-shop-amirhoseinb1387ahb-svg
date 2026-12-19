
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");


const sections = document.querySelectorAll("main section");
const itemsSection = sections[1];
const summarySection = sections[4];


const summarySpans = summarySection.querySelectorAll("span");
summarySpans[3].textContent = "رایگان";        
summarySpans[5].textContent = formatPrice(0);  


const changeQty = (id, amount) => {
  const cart = getCart();
  const item = cart.find((p) => p.id === id);   
  item.qty += amount;
  if (item.qty < 1) {
    item.qty = 1;                              
  }
  saveCart(cart);                               
  renderCart();                                 
};


const removeItem = (id) => {
  const cart = getCart();
  const newCart = cart.filter((p) => p.id !== id);   
  saveCart(newCart);
  renderCart();
};


const renderCart = () => {
  const cart = getCart();
  cartItems.innerHTML = "";                     
  let total = 0;

  for (const item of cart) {
    total += item.price * item.qty;            

    const row = document.createElement("tr");   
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

    cartItems.appendChild(row);                
  }

 
  cartTotal.textContent = formatPrice(total);
  summarySpans[1].textContent = formatPrice(total);

  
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


renderCart();