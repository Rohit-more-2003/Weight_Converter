const inputEl = document.getElementById("input");
const weightTextEl = document.getElementById("weight-kg");
const errorEl = document.getElementById("error");

let errorTime;
let weightTextTime;

function updateResult(){
    console.log("Called");

    // isNaN() is js function to check for Not-a-Number condition
    if(inputEl.value < 0 || isNaN(inputEl.value)){
        errorEl.innerText = "Please enter a valid number!";

        // clearTimeout is used to close the setTimeout for previous loop
        clearTimeout(errorTime);

        // setTimeout is used to automatically call for given instructions after set time
        // here, clears out input and errorText fields after 2 seconds
        errorTime = setTimeout(()=>{
            errorEl.innerText = "";
            inputEl.value = "";
        }, 2000);
    }
    else{
        weightTextEl.innerText = +(inputEl.value / 2.2).toFixed(2);

        clearTimeout(weightTextTime);

        // here clears out input and weightText fields after 10 seconds
        weightTextTime = setTimeout(()=>{
            weightTextEl.innerText = "";
            inputEl.value = "";
        }, 10000);
    }
}


inputEl.addEventListener("input", updateResult);