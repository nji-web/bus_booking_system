export  let cart=JSON.parse(localStorage.getItem('cart'));
//this is to get the cart from local storage and convert it back to an object
if(!cart){
[{
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity:2,
},{
    productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity:1
    //this tecknique of generating an id to identifying an image 
    //is called nomalization
}

];
}
//if there is no cart in the l.storage.we set it to an mpty array
function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
  //this to save the cart to local storage
  //local storage only save string so we use Json.stringify to convert the cart to a string
}
export function addtoCart(productId){
let matchingItem;
cart.forEach((cartitem)=>{
if(productId===cartitem.productId){
  matchingItem= cartitem;
}
});

if(matchingItem){
  matchingItem.quantity +=1;
}else{ 
  cart.push({
productId: productId,
quantity:1
});
}
//if the item is already in the cart,we increase the qantity by 1//
saveToStorage();
}

export function removeFromCart(productId){
  const newCart=[];

  cart.forEach((cartItem)=>{
if (cartItem.productId !== productId){
  newCart.push(cartItem);
}
  });
  cart = newCart;
  saveToStorage();
}