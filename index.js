const inputEl = document.getElementById("input");
const weightTextEl = document.getElementById("weight-kg");
const errorEl = document.getElementById("error");

function updateResult(){
    console.log("Called");
}


inputEl.addEventListener("input", updateResult);