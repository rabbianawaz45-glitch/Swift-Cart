let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let cartItems =document.getElementById("cartItems");

let totalPrice = document.getElementById("totalPrice");
cartItems.innerHTML = cart.map((item,index)=>`

<div class="cart-card">

<img src="${item.image}">

<h3>${item.title}</h3>

<h2>$${item.price}</h2>

<button onclick="removeItem(${index})">
Remove
</button>

</div>

`).join("");

//total
let total = 0;

cart.forEach(item=>{

    total += item.price;

});

totalPrice.innerText =
"Total : $" + total.toFixed(2);
//remove
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    location.reload();

}