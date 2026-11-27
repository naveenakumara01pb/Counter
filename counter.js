const display = document.getElementById("display");
function decrement(){
display.value = Number(display.value)-1;
display.style.color = "red";
}
function increment(){
display.value = Number(display.value)+1;
display.style.color = "green";
}
function reset(){
if(display.value === "0")
{
    display.style.color="black";
}
display.value = "0";
}