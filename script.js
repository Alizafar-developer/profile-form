let btnPaterns = document.querySelectorAll(".box");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newbtngame = document.querySelector(".new-btn");
let resetbtn = document.querySelector(".reset-btn");

let mode = "O";
let count = 0;
let gameover = false;

const reset = () => {
    mode = "O";
    enable();
    count = 0;
    gameover = false;
    msgcontainer.classList.add("hide");
};

const winPaterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];


btnPaterns.forEach(function(button) {
    button.addEventListener("click", function () {
        if (mode === "O") {
            button.textContent = "O";
            button.style.color = "#76ABAE";
            mode = "X";
        } else {
            button.textContent = "X";
            button.style.color = "#303841";
            mode = "O";
        };
        button.disabled = true;
        count++;
        checkwin();

        if (count == 9 && !gameover) {
            msg.innerText = "Match draw";
            msgcontainer.classList.remove("hide");
        }

   
    });
});

const showwinner = (winner) => {
    msg.innerText = `Congratulation, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disable();
    gameover = true;
};

const checkwin = () => {
    for (let paterns of winPaterns) {
      let pos1 = btnPaterns[paterns[0]].innerText;
      let pos2 = btnPaterns[paterns[1]].innerText;
      let pos3 = btnPaterns[paterns[2]].innerText;   
       if (pos1 != "" && pos2 != "" && pos3 != "") {
        if (pos1 == pos2 && pos2 == pos3) {
            console.log("Winner is " + pos1);
            showwinner(pos1);
        } 
    }
}

};


const disable = () => {
    for (let button of btnPaterns) {
        button.disabled = true;
    }
};


const enable = () => {
    for (let button of btnPaterns) {
        button.disabled = false;
        button.innerText = "";
    }
};

newbtngame.addEventListener("click", reset);
resetbtn.addEventListener("click", reset);