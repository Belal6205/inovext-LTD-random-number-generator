const mybutton = document.getElementById("rollbutton");
const mylabel = document.getElementById("mylabel");
const minInput = document.getElementById("minInput");
const maxInput = document.getElementById("maxInput");

mybutton.onclick = function() {
    const min = parseInt(minInput.value);
    const max = parseInt(maxInput.value);
    
    if (isNaN(min) || isNaN(max)) {
        mylabel.textContent = "Invalid input";
        return;
    }
    
    if (min >= max) {
        mylabel.textContent = "Min must be less than max";
        return;
    }
    
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    mylabel.textContent = randomNumber;
}