let display = document.getElementById("inputbox");  
let buttons = document.querySelectorAll('button');

let displayValue = "";

buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        if (value == 'AC') {   // Match with button text
            displayValue = "";
            display.value = displayValue;
        } 
        else if (value == 'DEL') {
            displayValue = displayValue.slice(0, -1);
            display.value = displayValue;
        } 
        else if (value == '=') {
            try {
                // Evaluate the expression safely
                displayValue = eval(displayValue).toString();
                display.value = displayValue;
            } catch {
                display.value = "Error";
                displayValue = "";
            }
        } 
        else {
            displayValue += value;
            display.value = displayValue;
        }
    });
});




