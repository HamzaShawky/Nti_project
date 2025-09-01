var coffeeNameInput=document.getElementById("coffeeName")
var coffeePriceInput=document.getElementById("coffeePrice")
var coffeeIngInput=document.getElementById("coffeeing")

var coffeeContainer=[]

if(localStorage.getItem("coffee")!=null){
    coffeeContainer =JSON.parse( localStorage.getItem("coffee") );
    display()
}

function addProduct()
{
    var product={
        name:coffeeNameInput.value,
        price:coffeePriceInput.value,
        ing:coffeeIngInput.value
    }
    coffeeContainer.push(product);
    localStorage.setItem("coffee",JSON.stringify(coffeeContainer))
    clear()
    display();
}


function display()
{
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
        </div>`
    }
    document.getElementById("all_product").innerHTML=cartona;
}

function clear()
{
    coffeeNameInput.value="";
    coffeePriceInput.value="";
    coffeeIngInput.value="";
}