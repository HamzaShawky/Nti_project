var productContainer = [
    {
        url: "coffee1.jpg",
        name: "Cappuccino",
        ing: "Espresso, steamed milk, milk foam",
        money: "$24.0",
        time:"new"
    },
    {
        url: "coffee2.jpg",
        name: "Latte",
        ing: "Espresso, steamed milk",
        money: "$18.0",
        time:"new"
    },
    {
        url: "coffee3.jpg",
        name: "Americano",
        ing: "Espresso, hot water",
        money: "$15.0",
        time:"new"
    },
    {
        url: "coffee4.jpg",
        name: "Mocha",
        ing: "Espresso, chocolate syrup, steamed milk, whipped cream",
        money: "$22.0",
        time:"new"
    },
    {
        url: "coffee19.jpg",
        name: "Macchiato",
        ing: "Espresso, steamed milk, milk foam",
        money: "$17.0",
        time:"new"
    },
    {
        url: "coffee20.jpg",
        name: "Flat White",
        ing: "Espresso, steamed milk",
        money: "$19.0",
        time:"new"
    },
    {
        url: "coffee7.jpg",
        name: "Cortado",
        ing: "Espresso, equal parts steamed milk",
        money: "$16.0",
        time:"new"
    },
    {
        url: "coffee8.jpg",
        name: "Affogato",
        ing: "Espresso, chocolate syrup, vanilla ice cream",
        money: "$20.0",
        time:"new"
    },
    {
        url: "coffee9.jpg",
        name: "Irish Coffee",
        ing: "Espresso, Irish whiskey, sugar, cream",
        money: "$28.0",
        time:"new"
    },
    {
        url: "coffee10.jpg",
        name: "Vienna Coffee",
        ing: "Espresso, whipped cream",
        money: "$21.0",
        time:"old"
    },
    {
        url: "coffee11.jpg",
        name: "Ristretto",
        ing: "Concentrated espresso shot",
        money: "$14.0",
        time:"old"
    },
    {
        url: "coffee12.jpg",
        name: "Doppio",
        ing: "Double shot espresso",
        money: "$16.0",
        time:"old"
    },
    {
        url: "coffee13.jpg",
        name: "Espresso Romano",
        ing: "Espresso, lemon slice",
        money: "$18.0",
        time:"old"
    },
    {
        url: "coffee14.jpg",
        name: "Turkish Coffee",
        ing: "Finely ground coffee, water, sugar",
        money: "$25.0",
        time:"old"
    },
    {
        url: "coffee15.jpg",
        name: "Cold Brew",
        ing: "Coarse coffee, cold water, ice",
        money: "$19.0",
        time:"old"
    },
    {
        url: "coffee16.jpg",
        name: "Iced Latte",
        ing: "Espresso, cold milk, ice",
        money: "$20.0",
        time:"old"
    },
    {
        url: "coffee17.jpg",
        name: "Frappe",
        ing: "Instant coffee, sugar, milk, ice",
        money: "$23.0",
        time:"old"
    },
    {
        url: "coffee18.jpg",
        name: "Bulletproof Coffee",
        ing: "Espresso, unsalted butter, coconut oil",
        money: "$26.0",
        time:"old"
    }
];

var coffeeContainer=[];
if(localStorage.getItem("coffee")!==null){
    coffeeContainer=JSON.parse( localStorage.getItem("coffee"));
    let cartona="";
    for(let i=0;i<coffeeContainer.length;i++){
        cartona+=`<div id="product">
            <img src="coffee5.jpg" alt="Coffee">
            <h4>${coffeeContainer[i].name}</h4>
            <p>${coffeeContainer[i].ing}</p>
            <div class="d-flex justify-content-between ">
            <h4>$${coffeeContainer[i].price}</h4>
            <button class="btn">+</button>
            </div>
            <span id="new">new</span>
            </div>`
    }
    document.getElementById("all_product").innerHTML=cartona;
}

function displayProduct()
{
    let cartona="";
    for(let i=0;i<productContainer.length;i++){
        if(productContainer[i].time==="new"){
            cartona+=`<div id="product">
        <img src="${productContainer[i].url}" alt="Coffee">
        <h4>${productContainer[i].name}</h4>
        <p>${productContainer[i].ing}</p>
        <div class="d-flex justify-content-between ">
        <h4>${productContainer[i].money}</h4>
        <button class="btn">+</button>
        </div>
        <span id="new">new</span>
        </div>`
            
        }
    else{
        cartona+=`<div id="product">
            <img src="${productContainer[i].url}" alt="Coffee">
            <h4>${productContainer[i].name}</h4>
            <p>${productContainer[i].ing}</p>
            <div class="d-flex justify-content-between ">
            <h4>${productContainer[i].money}</h4>
            <button class="btn">+</button>
            </div>
            
            </div>`
    }
}
    document.getElementById("all_product").innerHTML+=cartona;
}
displayProduct()



