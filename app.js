/* We will be creating a project that allows users to browse items and add
them to a shopping cart. You may use any theme you want. This project will
be revisited several times (adding UI layer, advanced sorting methods) so
pick something you’re happy with. We will
Create a list of at least 20 items to sell
Filter what products are shown with button clicks (clicks added later!)
Allow users to add to a cart
Remove Items from cart
Provide users a total for their purchase
*Later
All items shown and filtered on screen
Shopping cart with add/remove buttons and total order price */
shop=[
    {element:"Oxygen", price:0.02, abbreviation:"O",  atomicNumber:8, image:"Oxygen.png"},
    {element:"Calcium", price:1.64, abbreviation:"Ca",  atomicNumber:20, image:"Calcium.png"},
    {element:"Copper", price:6.57, abbreviation:"Cu",  atomicNumber:29, image:"Copper.jpg"},
    {element:"Strontium", price:9.44, abbreviation:"Sr",  atomicNumber:38, image:"Strontium.png"},
    {element:"Yttrium", price:15.82, abbreviation:"Y",  atomicNumber:39, image:"Yttrium.png"},
    {element:"Barium", price:3.84, abbreviation:"Ba",  atomicNumber:56, image:"Barium.png"},
    {element:"Mercury", price:292.69, abbreviation:"Hg",  atomicNumber:80, image:"Mercury.png"},
    {element:"Bismuth", price:24.09, abbreviation:"Bi",  atomicNumber:83, image:"Bismuth.png"},
    {element:"Hydrogen", price:1.13, abbreviation:"H",  atomicNumber:1, image:"Hydrogen.png"},
    {element:"Helium", price:44.00, abbreviation:"He",  atomicNumber:2, image:"Helium.png"},
    {element:"Nitrogen", price:0.06, abbreviation:"N",  atomicNumber:7, image:"Nitrogen.png"},
    {element:"Sodium", price:1.36, abbreviation:"Na",  atomicNumber:11, image:"Sodium.png"},
    {element:"Aluminum", price:1.39, abbreviation:"Al",  atomicNumber:13, image:"Aluminum.png"},
    {element:"Silicon", price:0.77, abbreviation:"Si",  atomicNumber:14, image:"Silicon.png"},
    {element:"Titanium", price:5.17, abbreviation:"Ti",  atomicNumber:22, image:"Titanium.png"},
    {element:"Iron", price:0.19, abbreviation:"Fe",  atomicNumber:26, image:"Iron.jpg"},
    {element:"Nickel", price:6.31, abbreviation:"Ni",  atomicNumber:28, image:"Nickel.png"},
    {element:"Silver", price:236.32, abbreviation:"Ag",  atomicNumber:47, image:"Silver.png"},
    {element:"Tungsten", price:16.01, abbreviation:"W",  atomicNumber:74, image:"Tungsten.png"},
    {element:"Gold", price:20430.96, abbreviation:"Au",  atomicNumber:79, image:"Gold.jpg"},
]
cart={items:[],price:0}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function inject(){
    const cardmenu = document.querySelector(".cardsmenu");
    shop.forEach(shop => {
    stockNumber = Math.round((Math.random()*16)+3)
    cardmenu.insertAdjacentHTML("beforeend", `
        <div class="card" id="M${shop.element}" data-item="${shop.element}" data-cost=${shop.price} data-stock=${stockNumber}> 
            <h2 class="title">${shop.element}</h2>
            <img class ="image" src="img/${shop.image}" alt="">
            <p class="desc">Abbreviation: ${shop.abbreviation}</p>
            <p class="desc">Atomic Number: ${shop.atomicNumber}</p>
            <p class="price">$${shop.price}</p>
            <button id="buy">Add to Cart</button>
        </div>
        `)    });
    const subtotal = document.querySelector(".total");
    subtotal.insertAdjacentHTML("beforeend",`<p class="total-title">Subtotal: $${cart.price}</p>`)
}
inject();

const buttons = document.querySelectorAll("#buy");
buttons.forEach((button)=>
  button.addEventListener("click",function(event){
    const nextItem = (event.target.closest(".card").getAttribute("data-item"));
    const nextPrice = (event.target.closest(".card").getAttribute("data-cost"));
    const nextStock = (event.target.closest(".card").getAttribute("data-stock"));
    const current = document.querySelector(`#M${nextItem}`)
    if (current.dataset.stock > 0){
    cart.price += parseFloat(nextPrice)
    listItems = cart.items
    dupeItems = false
    const newTotal = document.querySelector('.total-title');
    newTotal.textContent = `Subtotal: $${cart.price}`;
    listItems.forEach(cart =>{
    if(nextItem === cart){
        const change = document.querySelector(`#${nextItem}`)
        change.dataset.amount ++
        change.textContent= `${nextItem} $${nextPrice} x${change.dataset.amount}`  
        change.insertAdjacentHTML("beforeend", `<button id="remove">x</button> `)
        dupeItems = true
    }    removeButton();
    })
  if(dupeItems === false){
    const insideCart = document.querySelector(".cart");
    insideCart.insertAdjacentHTML("beforeend",
        `<p class = "select" id="${nextItem}" data-buy="${nextItem}" data-price="${nextPrice}" data-amount=1> ${nextItem} $${nextPrice}
        <button id="remove" >x</button> </p>`)
    const newTotal = document.querySelector('.total-title');
    newTotal.textContent = `Subtotal: $${cart.price}`;
    cart.items.push(`${nextItem}`)
    removeButton();
    }}

    current.dataset.stock --
    console.log(current.dataset.stock)
    }
));

function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}
filterByCat("all");


function removeButton(){
    const remove = document.querySelectorAll(".select");
    remove.forEach((button)=>
    button.addEventListener("click",function(event){
        const removeItem = (event.target.closest(".select").getAttribute("data-buy"));
        const removePrice = (event.target.closest(".select").getAttribute("data-price"));
        cart.price -= Math.round((parseFloat(removePrice))*100)/100
        cart.price = Math.round(cart.price*100)/100
        if(cart.price<0){
            cart.price = 0
        }
        listItems = cart.items
        const newTotal = document.querySelector('.total-title');
        newTotal.textContent = `Subtotal: $${cart.price}`;
        listItems.forEach(listItem =>{
            if(removeItem === listItem){
                const change = document.getElementById(removeItem)
                change.dataset.amount --
                change.textContent= `${removeItem} $${removePrice} x${change.dataset.amount}`  
                change.insertAdjacentHTML("beforeend", `<button id="remove">x</button> `)
            if(change.dataset.amount <=0){
                change.remove()
                newList = cart.items
                const index = newList.indexOf(removeItem);
                if (index !== -1){
                    newList.splice(index,1);
                }
                cart.items = newList
                }
            }})
    }));
}

couponchecker = 0
document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    y = document.querySelector("#coupon");
    w = document.querySelector(".discount-applied")
    if (y.value.toLowerCase() !== "science" && y.value.toLowerCase() !== "superconducter" && y.value.toLowerCase() !== "gold") {
        w.textContent = "Invalid discount"
        y.value = "";
    }
    else if (y.value.toLowerCase() === "science" || y.value.toLowerCase() === "superconducter" || y.value.toLowerCase() === "gold") {  
        if (couponchecker >= 1){
            w.textContent = ">You can only apply one discount"
            y.value = "";
        }
        else {      
            w.textContent = "Discount has been applied"
            couponchecker += 1
            y.value = "";
        }      
    }
}
)



