const monthNameEl =document.getElementById("month-name")
const dayNameEl =document.getElementById("day-name")
const dayNumEl =document.getElementById("day-number")
const yearEl =document.getElementById("year")

const date = new Date()
const month = date.getMonth()
 monthNameEl.innerText = date.toLocaleString("en",{
    month:"long"
 }) 
 dayNameEl.innerText = date.toLocaleString("en",{
    weekday:"long"
 }) 
dayNumEl.innerText = date.getDate()
yearEl.innerText =date.getFullYear()
// this is general express book_ticket button
const btnEl = document.querySelector(".button-general")


// passenger details
let profilePic = document.getElementById("profile-pic")
let inputFile = document.getElementById("input-file")
let picTicket = document.getElementById("ticket-pic")

inputFile.onchange = function(){
  profilePic.src = URL.createObjectURL(inputFile.files[0]);
}
