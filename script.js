const products = [
  {
    name: "Dota 2",
    category: "Games",
    price: 10,
    description: "Сотни героев и стратегия.",
    image: "images/dota2.jpg",
    popular: false,
  },
  {
    name: "Counter-Strike 2",
    category: "Shooter",
    price: 15,
    description: "Командные бои.",
    image: "images/cs2.jpg",
    popular: true,
  },
  {
    name: "GTA V",
    category: "Sport",
    price: 20,
    description: "Открытый мир.",
    image: "images/gta.jpg",
    popular: true,
  },
  {
    name: "Sims 4",
    category: "Games",
    price: 8,
    description: "Создавай жизнь.",
    image: "images/sims.jpg",
    popular: false,
  },
  {
    name: "Fortnite",
    category: "Shooter",
    price: 5,
    description: "Баттл-рояль.",
    image: "images/fortnite.png",
    popular: true,
  },
  {
    name: "Minecraft",
    category: "Games",
    price: 12,
    description: "Строй и выживай.",
    image:
      "https://avatars.mds.yandex.net/get-mpic/4497593/2a0000018ac0f03505f920764b68da831580/orig",
    popular: true,
  },
  {
    name: "Roblox",
    category: "Games",
    price: 5,
    description: "Играй и создавай.",
    image:
      "https://www.gamespot.com/a/uploads/screen_kubrick/1837/18375603/4605826-robloxfeatured.jpg",
    popular: true,
  },
  {
    name: "Hollow Knight",
    category: "Games",
    price: 14,
    description: "Мрачное приключение.",
    image: "images/hollowkn.jpg",
    popular: true,
  },
];

const productsContainer = document.querySelector(".products");
const categoryFilter = document.querySelector("#categoryFilter");
const sortSelect = document.querySelector("#sortSelect");
const searchInput = document.querySelector("#searchInput");

function renderProducts(data) {
  if (data.length === 0) {
    productsContainer.innerHTML = "<p class='empty'>Ничего не найдено</p>";
    return;
  }

  productsContainer.innerHTML = "";

  data.forEach((game) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img class="card__image" src="${game.image}" />
      <div class="card__content">
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        <div class="card__bottom">
          <span class="card__category">${game.category}</span>
          <span class="card__price">${game.price}$</span>
        </div>
      </div>
    `;

    productsContainer.appendChild(card);
  });
}

function updateProducts() {
  let result = [...products];

  const category = categoryFilter.value;
  const sort = sortSelect.value;
  const search = searchInput.value.toLowerCase();

  if (category !== "all") {
    result = result.filter((p) => p.category === category);
  }

  result = result.filter((p) => p.name.toLowerCase().includes(search));

  if (sort === "asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "popular") {
    result = result.filter((p) => p.popular);
  }

  renderProducts(result);
}

categoryFilter.addEventListener("change", updateProducts);
sortSelect.addEventListener("change", updateProducts);
searchInput.addEventListener("input", updateProducts);

renderProducts(products);
