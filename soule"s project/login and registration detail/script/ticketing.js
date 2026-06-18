const NameTicket = document.getElementById("name-ticket")
const nameBook = document.getElementById("name")

const contactTicket = document.getElementById("contact-ticket")
const contactBook = document.getElementById("phone")

const seatTicket = document.getElementById("seat-ticket")
const seatBook = document.getElementById("select-seat")

const bookButton = document.querySelector(".button-book")

function generateseatTicket(){
 const letters ="ABCDEFGHIJKLMNOPQISTUVWSYZ";

 const randomletter = letters[Math.floor(Math.random() * letters.length)]

 const randomNumber = Math.floor(Math.random() * 60) + 1;

 seatBook.innerHTML = randomletter + randomNumber;

}
// use to add the value that are found in register to be seen in ticketing
function linkingData(){
const name = nameBook.Value;
NameTicket.innerHTML = name

const contact = contactBook.value;
contactTicket.innerHTML = contact;

const seat = seatBook.value;
seatTicket.innerHTML = seat 
}
bookButton.addEventListener("click",()=>{
   generateseatTicket();
   linkingData();
})