const loadProductsHome = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  displayDataHome(data);
};

const generateStarRating = (rating) => {
  return `<input type="radio" name="rating-${Math.random()}" class="mask mask-star-2 bg-orange-400" checked="checked" />`;
};

const displayDataHome = (products) => {
  const homeProductContainer = document.getElementById(
    "home-product-container",
  );

  homeProductContainer.innerHTML = "";

  for (const product of products) {
    if (product.id <= 3) {
      const homeProductDiv = document.createElement("div");
      homeProductDiv.innerHTML = `
            <div class="card bg-base-100 shadow-md h-full flex flex-col">
          <figure class="h-56 flex items-center justify-center bg-gray-200 p-4">
            <img
              src="${product.image}"
              alt="${product.category}"
              class="max-h-full object-contain"
            />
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
        </div>
            `;

        homeProductContainer.appendChild(homeProductDiv);
    }
  }
};

loadProductsHome();