const showHomeView = () => {
  document.getElementById("home-view").classList.remove("hidden");
  document.getElementById("products-view").classList.add("hidden");
  
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
  });
  document.getElementById("nav-home").classList.add("active");
  
  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.classList.remove("active");
  });
  document.getElementById("mobile-nav-home").classList.add("active");
};

const showProductsView = () => {
  document.getElementById("home-view").classList.add("hidden");
  document.getElementById("products-view").classList.remove("hidden");
  
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
  });
  document.getElementById("nav-products").classList.add("active");
  
  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.classList.remove("active");
  });
  document.getElementById("mobile-nav-products").classList.add("active");
  document.querySelector(".dropdown").removeAttribute("open");
  
  if (!window.productsLoaded && typeof loadCategoryButton === 'function') {
    loadCategoryButton();
    window.productsLoaded = true;
  }
};

document.getElementById("nav-home").addEventListener("click", showHomeView);
document.getElementById("nav-products").addEventListener("click", showProductsView);


document.getElementById("mobile-nav-home").addEventListener("click", () => {
  showHomeView();
  const dropdown = document.querySelector(".dropdown");
  if (dropdown) {
    dropdown.blur();
  }
});

document.getElementById("mobile-nav-products").addEventListener("click", () => {
  showProductsView();
  const dropdown = document.querySelector(".dropdown");
  if (dropdown) {
    dropdown.blur();
  }
});

showHomeView();
