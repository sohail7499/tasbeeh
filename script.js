const tesbeehSelector = document.getElementById("tesbeehSelector");
const editBtn = document.getElementById("editBtn");
const resetBtn = document.getElementById("resetBtn");
const countDisplay = document.getElementById("countDisplay");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");

let count = 0;
let incrementValue = parseInt(tesbeehSelector.value);

function incrementCount() {
    count+= incrementValue;
    countDisplay.innerText = count;
}

incrementBtn.addEventListener("click", () =>{
    incrementCount();
    countDisplay.textContent = count;
})