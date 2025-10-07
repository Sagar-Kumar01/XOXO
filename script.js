let contener = document.querySelector("#contener");
let reset = document.querySelector("#reset");

let xchance = true;
let ochance = false;

let arr = [[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]];
let count = 0;

let p = {
    "one":0,
    "two":1,
    "three":2,
    "four":0,
    "five":1,
    "six":2,
    "seven":0,
    "eight":1,
    "nine":2
}



contener.addEventListener("click",(e)=>{
    if((e.target.tagName.toLowerCase() == "div") && xchance && e.target.textContent == ""){
        e.target.textContent = "X"
        xchance = false;
        logic(e.target.id,1);
    }else if(e.target.textContent == ""){
        e.target.textContent = "O"
        xchance = true;
        logic(e.target.id,0);
    }
    count+=1;

    if(count>=5){
        let x = result(arr);
        if(x == 1){
            setTimeout(()=>{
            alert("X win");
            resetting();
            },100)
            c = 0;
            
        }
        if(x == 0){
            setTimeout(()=>{
            alert("O win");
            resetting();
            },100)
            c = 0;
        }
        if(x == -1){
            setTimeout(()=>{
            alert("Draw");
            resetting();
            },100)
            c = 0;
        }
    }
    
});

function logic(id,num){
    if(id == "one" || id == "two" || id == "three"){
        arr[0][p[id]] = num;
        
    }
    if(id == "four" || id == "five" || id == "six"){
        arr[1][p[id]] = num;
        
    }
    if(id == "seven" || id == "eight" || id == "nine"){
        arr[2][p[id]] = num;
        
    }
}

function result(arr) {
  // Check all rows
  for (let i = 0; i < 3; i++) {
    if (arr[i][0] === arr[i][1] && arr[i][1] === arr[i][2] && arr[i][0] !== -1) {
      return arr[i][0]; 
    }
  }

  // Check all columns
  for (let j = 0; j < 3; j++) {
    if (arr[0][j] === arr[1][j] && arr[1][j] === arr[2][j] && arr[0][j] !== -1) {
      return arr[0][j]; 
    }
  }

  // Check main diagonal
  if (arr[0][0] === arr[1][1] && arr[1][1] === arr[2][2] && arr[0][0] !== -1) {
    return arr[0][0];
  }

  // Check anti-diagonal
  if (arr[0][2] === arr[1][1] && arr[1][1] === arr[2][0] && arr[0][2] !== -1) {
    return arr[0][2];
  }

  // Check if board is full
  let isFull = true;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (arr[i][j] === -1) {
        isFull = false;
        break;
      }
    }
  }

  // If board full and no winner → draw
  if (isFull) return -1;

  
}

function resetting(){
    let x = document.querySelectorAll("#contener div");
    

    x.forEach((val)=>{
        val.textContent = "";
    })
    arr = [[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]];
    xchance = true;
    ochance = false;

}

reset.addEventListener("click",()=>{
    resetting();
})
