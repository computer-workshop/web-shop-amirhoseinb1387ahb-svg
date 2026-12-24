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

const searchInput = document.querySelector("#search");

if (searchInput !== null) {
  const grid = document.querySelector(".products-grid");

  const notFound = document.createElement("p");
  notFound.textContent = "محصولی یافت نشد.";
  notFound.classList.add("hidden");
  grid.parentElement.appendChild(notFound);

  const searchProducts = () => {
    const text = searchInput.value.trim().toLowerCase();
    let count = 0;

    for (const card of cards) {
      const name = card.getAttribute("data-name").toLowerCase();

      if (name.includes(text)) {
        card.classList.remove("hidden");
        count += 1;
      } else {
        card.classList.add("hidden");
      }
    }

    if (count === 0) {
      notFound.classList.remove("hidden");
    } else {
      notFound.classList.add("hidden");
    }
  };

  searchInput.addEventListener("input", searchProducts);

  const searchBtn = searchInput.nextElementSibling;
  searchBtn.addEventListener("click", searchProducts);
}