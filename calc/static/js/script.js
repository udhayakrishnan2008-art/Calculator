
function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let display = document.getElementById("display");

    try {
        let expression = display.value;

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        display.value = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(Number(display.value))) {
            throw new Error("Invalid result");
        }

    } catch (error) {
        display.value = "Error";
    }
}
