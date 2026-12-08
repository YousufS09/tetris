const CELL = 30;
const canvas = document.getElementById("board");
const ctxt  = canvas.getContext("2d");
ctxt.fillStyle = "#00008b";
ctxt.fillRect(0, 0, canvas.width , canvas.height);
// ctxt.fillStyle = "#FF0000";
// ctxt.fillRect(60,150,30, 30);
function drawCell(column, row, color){
    ctxt.fillStyle = color;
    ctxt.fillRect(column*CELL, row*CELL, CELL, CELL);
}

drawCell(2,3,"#000000");