
const getProduct = (card) => {
  return {
    id: Number(card.getAttribute("data-id")),
    name: card.getAttribute("data-name"),
    price: Number(card.getAttribute("data-price")),
    image: card.querySelector("img").getAttribute("src"),
    description: card.querySelector("p").textContent,   
  };
};


const cards = document.querySelectorAll(".product-card");

for (const card of cards) {

  const btn = card.querySelector("button");
  btn.addEventListener("click", () => {
    addProduct(getProduct(card), 1);
  });


  const links = card.querySelectorAll("a");
  for (const link of links) {
    link.addEventListener("click", () => {
      saveSelectedProduct(getProduct(card));
    });
  }
}