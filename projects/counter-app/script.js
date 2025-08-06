const counterEl = document.getElementById('counter');
const incBtn     = document.getElementById('increment');
const decBtn     = document.getElementById('decrement');
const resetBtn   = document.getElementById('reset');

let count = 0;

function updateDisplay() {
   counterEl.textContent = count;
}

incBtn.addEventListener('click', () => {
     count++; 
    updateDisplay(); 
    

});
decBtn.addEventListener('click', () => {
     count--;
     updateDisplay();
     

});
resetBtn.addEventListener('click', () => {
     count = 0; 
    updateDisplay(); 
    

});

updateDisplay();
