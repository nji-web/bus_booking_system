import {cart ,addtoCart} from '../data/cart.js';
// is to get avaraible out of the module
import {products} from '../data/products.js';
import { formalCurrency } from './Utils/money.js';
let productsHtml='';

products.forEach((product)=>{
productsHtml +=`
<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">/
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
            $${formalCurrency(product.priceCents)}
            <!--toFixed(2) makes sure there are always 2 decimal places -->
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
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

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-Id="${product.id}">
          <!--data-product-name is a custom attribute to help us identify which product was added to the cart -->
            Add to Cart
          </button>
        </div>  
`;

});
document.querySelector('.js-products-grid').innerHTML=productsHtml;
function updatecartQuantity(){
let cartQuantity=0;
cart.forEach((cartitem)=>{
cartQuantity += cartitem.quantity;
});
document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
//this will update the cart number in the html//
}

document.querySelectorAll('.js-add-to-cart')
.forEach((button)=>{
button.addEventListener('click',()=>{
const productId=button.dataset.productId;
//dataset allow us to access products attributes like, names ,stars count of the product//
addtoCart(productId);
updatecartQuantity();

});
});
cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;

    products.forEach((product) => {
        if (product.id === productId) {
            matchingProduct = product;
        }
    });
    // this is to access the matching product using id
    cartSummaryHTML += `
 <!--this is to add the html in the javascript-->
<div class="cart-item-container 
js-cart-item-container-${matchingProduct.id}">
    <div class="delivery-date">
        Delivery date: Tuesday, June 21
    </div>

    <div class="cart-item-details-grid">
        <img class="product-image"
        src="${matchingProduct.image}">

        <div class="cart-item-details">
        <div class="product-name">  
         ${matchingProduct.name}
        </div>
        <div class="product-price">
        $${formalCurrency(matchingProduct.priceCents)}
        </div>
        <div class="product-quantity">
            <span>
            Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary">
            Update
            </span>
            <span class="delete-quantity-link link-primary 
            js-delete-link" data-product-id="${matchingProduct.id}">
            Delete
            </span>
        </div>
        </div>

        <div class="delivery-options">
        <div class="delivery-options-title">
            Choose a delivery option:
        </div>
        <div class="delivery-option">
            <input type="radio" checked
            class="delivery-option-input"
            name="delivery-option-1">
            <div>
            <div class="delivery-option-date">
                Tuesday, June 21
            </div>
            <div class="delivery-option-price">
                FREE Shipping
            </div>
            </div>
        </div>
        <div class="delivery-option">
            <input type  ="radio"
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
            <div>
            <div class="delivery-option-date">
                Wednesday, June 15
            </div>
            <div class="delivery-option-price">
                $4.99 - Shipping
            </div>
            </div>
        </div>
        <div class="delivery-option">
            <input type="radio"
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
            <!--this will make the radio selector to have different names --> 
            <div>
            <div class="delivery-option-date">
                Monday, June 13
            </div>
            <div class="delivery-option-price">
                $9.99 - Shipping
            </div>
            </div>
        </div>
        </div>
    </div>
    </div>
    `;
});

