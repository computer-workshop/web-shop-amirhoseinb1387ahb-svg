const product = getSelectedProduct();        


if (product !== null) {

  const sections = document.querySelectorAll("main section");
  const topSection = sections[0];
  const infoSection = sections[1];
  const descSection = sections[2];


  const title = topSection.querySelector("h1");
  const crumbs = topSection.querySelectorAll("span");   
  const image = infoSection.querySelector("img");
  const name = infoSection.querySelector("h2");
  const price = infoSection.querySelector("p");       
  const addLink = infoSection.querySelector("a");      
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


  addLink.addEventListener("click", (e) => {
    e.preventDefault();                          
    let qty = Number(qtyInput.value);           
    if (qty < 1) {
      qty = 1;
    }
    addProduct(product, qty);
  });
}