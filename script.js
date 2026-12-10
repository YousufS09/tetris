    const CELL = 30;
    const canvas = document.getElementById("board");
    const ctxt  = canvas.getContext("2d");

    // ctxt.fillStyle = "#FF0000";
    // ctxt.fillRect(60,150,30, 30);
    function drawCell(column, row, color){
        ctxt.fillStyle = color;
        ctxt.fillRect(column*CELL, row*CELL, CELL, CELL);
    }

    const arr= [];
    for(let i = 0 ; i < 20 ; i++){
        let innerArray = new Array(10).fill(null);
        arr.push(innerArray)
    }
    arr[3][1] = "null";
    // arr[3][2] = "black";
    // arr[3][3] = "black"

    function drawBoard(){
        ctxt.fillStyle = "#00008b";
        ctxt.fillRect(0, 0, canvas.width , canvas.height);
        

        for(let i = 0 ; i<20; i++){
            for(let j = 0 ; j<10; j++){
                if( arr[i][j] !== null){
                    drawCell(j, i, arr[i][j]);
                }
            }
            arr[i][j] = null;
        }
    }

drawBoard();