let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGame=document.querySelector("#new-game");
let msgContainer=document.querySelector(".message");
let msg=document.querySelector("#win-msg");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];

const resetgame = () =>{
    let turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner = (Winner) =>{
    msg.innerText = `Congratulations! The winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
boxes.forEach((box) =>{
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
            box.style.color="black";
        }
        box.disabled=true;
        checkwinner();
    });
});
const checkwinner= () => {
    for(let pattern of winPatterns){
        let posit1=boxes[pattern[0]].innerText;
        let posit2=boxes[pattern[1]].innerText;
        let posit3=boxes[pattern[2]].innerText;

        if (posit1!="" && posit2!="" && posit3!=""){
            if(posit1===posit2 && posit2===posit3){
                console.log("Winner",posit1);
                showWinner(posit1);
            }
        }
    }
};
newGame.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);