const products=[{
image:'images/products/athletic-cotton-socks-6-pairs.jpg',
name:'  Black and Gray Athletic Cotton Socks - 6 Pairs',
rating:{
    stars:4.5,
    count:87
},
priceCent:1090

},{
     image:'images/products/intermediate-composite-basketball.jpg',
    name: 'Intermediate Size Basketball',
    rating:{
        stars:4,
        count:127
    },
    priceCent:1090
},{
    image:'images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg',
    name:'Adults Plain Cotton T-Shirt - 2 Pack',
    rating:{
        stars:4.5,
        count:56
    },
    priceCent:799
}
];
let productsHtml='';

products.forEach((product)=>{
productsHtml +=`
<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
         ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
              <!--we mutiply * 10 to remove the decimal point for the file name -->
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCent / 100).toFixed(2)}
            <!--toFixed(2) makes sure there are always 2 decimal places -->
          </div>

          <div class="product-quantity-container ">
            <select class="js-quantity-selector-${product.id}">
            <!--product.id in the js-quantity-selector is a dynamic value that will be different for each product-->
              <option selected value="1" >1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button id="add-cart" class="add-to-cart-button button-primary js-add-to-cart"
          data-product-Id="${product.Id}">
          <!--data-product-name is a custom attribute to help us identify which product was added to the cart -->
            Add to Cart
          </button>
        </div>  
`;

});
document.querySelector('.js-products-grid').innerHTML=productsHtml;
const addedMessageTimeouts={};
document.querySelectorAll('.js-add-to-cart')
.forEach((button)=>{
button.addEventListener('click',()=>{
const productId=button.dataset.productId;
//dataset allow us to access products attributes like, names ,stars count of the product//

let matchingItem;
cart.forEach((item)=>{
if(productId===item.productId){
  matchingItem= item;
}
});




 const quantitySelector= document.querySelector(`.js-quantity-selector-${productId}`);
 
 const quantity=Number(quantitySelector.value);
 //we get the value of the quantity selector and convert it to a number//
if(matchingItem){
  matchingItem.quantity =+ quantity;

}else{
  display='';
  cart.push({
productId:productId,
quantity:quantity
});
}
//if the item is already in the cart,we increase the qantity by 1//
let cartQuantity=0;
cart.forEach((item)=>{
cartQuantity +=item.quantity;
});
document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
//this will update the cart number in the html//
const addedMessage=document.querySelector(`.js-added-to-cart-${productId}`);
addedMessage.classList.add('added-to-cart-visible');
//classlist.add is used to add a class
const previousTimeoutId= addedMessageTimeouts[productId];
if(previousTimeoutId){
  clearTimeout(previousTimeoutId);
}
const timeoutId=
setTimeout(()=> {
addedMessage.classList.remove('added-to-cart-visible');
},2000);

previousTimeoutId= addedMessageTimeouts[productId]= timeoutId;
});
});


