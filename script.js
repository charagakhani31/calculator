let screen = document.querySelector("input");
let buttons = document.querySelectorAll("button");

buttons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        let value = btn.innerText;

        if (value === "AC") {
            screen.value = "";
            return;
        }

        if (value === "<-") {
            screen.value = screen.value.slice(0, -1);
            return;
        }

        if (value === "=") {

            let operator;
            let opIndex;

            for (let i = 0; i < screen.value.length; i++) {
                if (
                    screen.value[i] === "+" ||
                    screen.value[i] === "-" ||
                    screen.value[i] === "*" ||
                    screen.value[i] === "/"
                ) {
                    operator = screen.value[i];
                    opIndex = i;
                    break;
                }
            }

            if (opIndex === undefined) {
                screen.value = "Error";
                return;
            }

            let left = screen.value.slice(0, opIndex);
            let right = screen.value.slice(opIndex + 1);

            if (left === "" || right === "") {
                screen.value = "Error";
                return;
            }

            let num1 = Number(left);
            let num2 = Number(right);

            let result;

            if (operator === "+") result = num1 + num2;
            if (operator === "-") result = num1 - num2;
            if (operator === "*") result = num1 * num2;
            if (operator === "/") result = num1 / num2;

            screen.value = result;
            return;
        }

        screen.value += value;

    });

});