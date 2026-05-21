const productDiv=
document.getElementById(
"products"
);

const search=
document.getElementById(
"search"
);

function display(items){

productDiv.innerHTML="";

items.forEach(product=>{

productDiv.innerHTML+=`

<div class="card">

<img
src="${product.image}">

<h3>

${product.name}

</h3>

<p>

₹${product.price}

</p>

<button>

Buy

</button>

</div>

`;

});

}

display(products);

search.addEventListener(
"input",
()=>{

const filtered=
products.filter(item=>

item.name
.toLowerCase()

.includes(

search.value
.toLowerCase()

)

);

display(filtered);

}

);