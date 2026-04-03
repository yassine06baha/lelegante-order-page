const items = [
  { name: "Robe Satin Beige", price: 49 },
  { name: "Ensemble Élégance Noire", price: 65 },
  { name: "Sac Minimal Chic", price: 29 },
  { name: "Robe Longue Rose Nude", price: 55 }
];

const cart = [];
const itemsContainer = document.getElementById("items");
const cartList = document.getElementById("cart-list");
const totalElement = document.getElementById("total");
const preview = document.getElementById("message-preview");
const orderBtn = document.getElementById("order-btn");

function renderItems() {
  itemsContainer.innerHTML = "";
  items.forEach(item => {
    const article = document.createElement("article");
    article.className = "item";
    article.innerHTML = `
      <h3>${item.name}</h3>
      <p>Prix : ${item.price}€</p>
      <button>Ajouter au panier</button>
    `;
    article.querySelector("button").addEventListener("click", () => {
      cart.push(item);
      renderCart();
    });
    itemsContainer.appendChild(article);
  });
}

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price}€`;
    cartList.appendChild(li);
    total += item.price;
  });

  totalElement.textContent = `${total}€`;
}

orderBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    preview.textContent = "Le panier est vide.";
    return;
  }

  let message = "Bonjour, je souhaite commander :\n";
  cart.forEach(item => {
    message += `- ${item.name} (${item.price}€)\n`;
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  message += `Total estimé : ${total}€\nMerci.`;

  preview.textContent = message;
});

renderItems();
renderCart();
