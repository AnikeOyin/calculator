

let display = document.getElementById('output');
function addInput(input){
    // alert(`Clicked ${input}`);
    display.value += input;
}

function displayResult(){
    display.value = eval(display.value)
}

function clearInput() {
    display.value = ''
}

function removeLastInput() {
    display.value = display.value.slice(0,display.value.length - 1)
}