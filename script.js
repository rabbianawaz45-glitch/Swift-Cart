
let data1 = document.querySelector("#data");
let viewproduct = document.querySelector("#viewproduct");
let popup = document.querySelector("#popup");
let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
document.getElementById("cart-count").innerText = cart.length;

fetch("https://fakestoreapi.com/products")
    .then((r) => r.json())
    .then((d) => {

        allProducts = d;

        displayProducts(
            allProducts.filter(
                (e) =>
                    e.category === "men's clothing" ||
                    e.category === "jewelery"
            )
        );
    });

function displayProducts(products) {
    data1.innerHTML = products
        .map(
            (m) => `
      <div class="cards">
        <div class="images">
          <img src="${m.image}">
        </div>

        <div class="text" style="line-height:1.5">
          <h4>${m.title}</h4>
          <h4 style="color:orangered">$${m.price}</h4>
          <h4 style="color:grey;font-weight:lighter">${m.category}</h4>
          
        </div>

        <button class="View"  onClick="handleadd(${m.id})">View Product</button>
      </div>
    `
        )
        .join("");



}


function handleadd(id) {
    console.log(id);
    popup.style.display = "flex";
    let data = allProducts.find((p) => p.id === id);

    console.log(data);

    viewproduct.innerHTML = `
  <button class="close" onclick="closePopup()">✖</button>
    <div class="product-popup" >
      <div class="product-images">
        <img src="${data.image}">
      </div>

      <div class="product-text" style="line-height:1.5">
        <h4 style="margin-bottom: 15px; font-size: x-large">${data.title}</h4>
        <h4 style="color:orangered">$${data.price}</h4>
        <h4 style="color:grey;font-weight:lighter">${data.category}</h4>
        <p style=" margin-top:20px; color:gray; line-height:1.8;">${data.description}</p>
        <button class="View" onclick="addtoCart(${data.id})">Add to Cart </button>

      </div>
    </div>
  `;
}
function closePopup() {
    popup.style.display = "none";
}

  function addtoCart(id){
   let product= allProducts.find((f)=>
        f.id==id
    );
    cart.push(product)
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").innerText=cart.length
    alert("Product added to cart successfully");  
}

let cartIcon=document.getElementById("cartIcon");
cartIcon.addEventListener("click",()=>{
     window.location.href="cart.html"
})
let cartCount = document.getElementById("cart-count");

cartCount.innerText = cart.length;


let search = document.getElementById("search");

search.addEventListener("input", function () {

    let keyword = search.value.toLowerCase();

    let filtered = allProducts.filter((product) =>
        product.title.toLowerCase().includes(keyword)
    );
    if (filtered.length === 0) {
        data1.innerHTML = "<h2> No product found </h2>"
    }
    else {
        displayProducts(filtered);
    }
}
);                                      





