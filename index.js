let count;
document.getElementById("increase").onclick = function(){
    count = Number(document.getElementById("count").textContent);
    count = count+1;
    document.getElementById("count").textContent=count;

}
document.getElementById("decrease").onclick = function(){
    count = Number(document.getElementById("count").textContent);
    count = count-1;
    document.getElementById("count").textContent=count;

}
document.getElementById("reset").onclick = function(){
    count = Number(document.getElementById("count").textContent);
    count = 0;
    document.getElementById("count").textContent=count;

}

