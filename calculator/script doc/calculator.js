
let calculation = localStorage.getItem('.js-calculation') || '';

 function updateCalculation(value){
calculation += value;

displayCalculation();

localstorage.setItem('calculation',calculation);
}
function displayCalculation(){
document.querySelector('.js-calculation').innerHTML=calculation;
}