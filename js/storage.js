
const readData = (key) => {
  try {
    const data = localStorage.getItem(key);  
    if (data === null) {
      return [];                              
    }
    return JSON.parse(data);                
  } catch (error) {
    return [];                              
  }
};


const writeData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));  
};


const getCart = () => readData("cart");
const getOrders = () => readData("orders");


const saveOrders = (orders) => {
  writeData("orders", orders);
};


const updateCartCount = () => {
  const cart = getCart();
  let count = 0;
  for (const item of cart) {
    count += item.qty;                       
  }
  const countEl = document.querySelector("#cart-count");
  countEl.textContent = count;               
};


const saveCart = (cart) => {
  writeData("cart", cart);
  updateCartCount();
};


const formatPrice = (price) => {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
};

const addProduct = (product, qty) => {
  const cart = getCart();
  const found = cart.find((item) => item.id === product.id);   

  if (found) {
    found.qty += qty;                                        
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty,
    });                                                      
  }

  saveCart(cart);
};

// ذخیرهٔ محصولی که کاربر روی آن کلیک کرده
const saveSelectedProduct = (product) => {
  localStorage.setItem("selectedProduct", JSON.stringify(product));
};


const getSelectedProduct = () => {
  try {
    return JSON.parse(localStorage.getItem("selectedProduct"));
  } catch (error) {
    return null;
  }
};

updateCartCount();