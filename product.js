
let allProducts = [];

const loadAllProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  allProducts = data;
  displayDataProducts(data);
};

const loadCategoryButton = async () => {
  const response = await fetch("https://fakestoreapi.com/products/categories");
  const data = await response.json();
  displayCategoryBtn(data);
};

const setActiveBtn = (clickedBtn) => {
  const buttons = document.querySelectorAll('#category-btn .btn');
  buttons.forEach(btn => {
    btn.classList.remove('bg-primary', 'text-white');
    btn.classList.add('bg-base-100');
  });

  clickedBtn.classList.add('bg-primary', 'text-white');
  clickedBtn.classList.remove('bg-base-100');
};

const displayCategoryBtn = (categories) => {
  const categoryButton = document.getElementById("category-btn");
  categoryButton.innerHTML = "";

  // "All" button
  const allCategoryBtn = document.createElement("button");
  allCategoryBtn.classList.add("btn", "bg-base-100", "rounded-3xl");
  allCategoryBtn.textContent = "All";
  categoryButton.appendChild(allCategoryBtn);

  allCategoryBtn.addEventListener('click', () => {
    setActiveBtn(allCategoryBtn);
    if (allProducts.length) {
      displayDataProducts(allProducts);
    } else {
      loadAllProducts();
    }
  });

  for (const category of categories) {
    const categoryBtn = document.createElement("button");
    categoryBtn.classList.add("btn", "bg-base-100", "rounded-3xl");
    categoryBtn.textContent = category;
    categoryButton.appendChild(categoryBtn);

    categoryBtn.addEventListener('click', () => {
      setActiveBtn(categoryBtn);
      fetch(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`)
        .then(res => res.json())
        .then(data => displayDataProducts(data));
    });
  }

  setActiveBtn(allCategoryBtn);
  loadAllProducts();
};

const displayDataProducts = (products) => {
  const container = document.getElementById("product-container");
  container.innerHTML = "";

  for (const product of products) {
    const card = document.createElement("div");
    card.classList.add("card", "bg-base-100", "shadow-md", "h-full", "flex", "flex-col");
    card.innerHTML = `
      <figure class="h-56 flex items-center justify-center bg-gray-200 p-4">
        <img src="${product.image}" alt="${product.category}" class="max-h-full object-contain" />
      </figure>
      <div class="card-body flex flex-col justify-between flex-1 space-y-2">
        <div>
          <div class="card-actions justify-between">
            <div class="badge bg-blue-100 font-semibold text-primary">
              ${product.category}
            </div>
            <div class="badge gap-1">
              <div class="rating rating-xs">
                ${generateStarRating(product.rating.rate)}
              </div>
              ${product.rating.rate}(${product.rating.count})
            </div>
          </div>
          <h2 class="card-title text-sm md:text-base">
            ${product.title}
          </h2>
          <p class="text-lg font-bold">$${product.price}</p>
        </div>
        <div class="card-actions justify-between">
          <button class="btn btn-default px-6 md:px-8 rounded-lg">
            <i class="fa-regular fa-eye text-neutral"></i>
            Details
          </button>
          <button class="btn btn-primary px-6 md:px-8 rounded-lg">
            <i class="fa-solid fa-cart-shopping text-white"></i>
            Add
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  }
};