let inputbox = document.getElementById('result');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons)
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            string = eval(string);
            inputbox.value = string;
        }
        else if (e.target.innerHTML == "AC") {
            string = "0";
            inputbox.value = string;
        }
        else if (e.target.innerHTML == "DEL") {
            let newString = string.substring(0, string.length - 1);
            string = newString
            inputbox.value = string;

        }
          else{
              string +=e.target.innerHTML;
              inputbox.value=string;
            }



    })

});