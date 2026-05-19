// const product = {
//     name: "ball pen",
//     price : 20,
//     rating : 7,
//     isAvailable : true,
//     offer : 10,
// }

// console.log(product);

// const profile = {
//     name : "ali zafar",
//     followers : 1000000,
//     followind : 100,
//     isFollow : false,
//     post : 140,
// }

// console.log(profile);

// let num = prompt("Enter a number");

// if (num % 5 === 0) {
//     console.log("The number is divisible by 5");    
// } else { 
//     console.log("The number is not divisible by 5");
// }

// let score = 50;

// if (score > 89) {
//     console.log("Grade A");
// } else if (score >  79) {
//     console.log("Grade B");
// } else if (score > 69) {
//     console.log("Grade C");
// } else if (score > 59) {
//     console.log("Grade D");
// } else {
//     console.log("Grade F");
// } 
// console.log(score);

// for (let i = 1; i <= 100; i++) {
//     if (i % 2 !== 0) {
//         console.log(i + " is odd");    
//     } else {
        
//     }
// } 

// let user = prompt("guess the number");

// let number = 3;

// if ( user == number) {
//     console.log("Congratulations! You guessed the number correctly.");
// } else {
//     console.log("Sorry, that's not the correct number. Try again!");
// }

// let fullName = prompt("enter your fullname");

// let userName = "@" + fullName + fullName.length;
// console.log(userName);

// let marks = [85, 92, 78, 96, 88];

// let sum = 0;

// for (let val of marks) {
//     sum += val;
// }
// let average = sum / marks.length;

// console.log(`the average marks is ${average}`);


// let items = [250, 150, 300, 200, 100];

// for (let val of items) {
//     let  offer = val / 10;
//     let finalPrice = val - offer;
//     console.log(`The final price is = ${finalPrice}`);
// }

// let companies = ["Google", "Apple", "Microsoft", "Amazon", "Facebook"];

// companies.shift();
// companies.splice(2, 1, "uber");
// companies.push("netflix");
// console.log(companies);

// const countvowels = (str) => {
//     let count = 0;
//     for (let char of str) {
//         if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//             count++;
//         }
//     }
//     console.log(count);

// }

// let nums = [1, 2, 3, 4, 5];

// nums.forEach ((num) => {
//     console.log (num*2);
// })

// let marks = [85, 92, 78, 96, 88];

// let toppermarks = marks.filter((val) => {
//     return val > 90;
// });
// console.log(toppermarks);

// let n = prompt("Enter a number");

// let arr = [];

// for (let i = 1; i <= n; i++) {
//     arr[i-1] = i;
// }
// console.log(arr);

// let sum = arr.reduce((acc, val) => {
//     return acc + val;
// });
// console.log(sum);

// let multiply = arr.reduce((acc, val) => {
//     return acc * val;
// });
// console.log(multiply);

// let h2 = document.querySelector("h2");
// h2.innerText = h2.innerText + " and welcome to the world of programming";
// console.log(h2.innerText);

// let divs = document.querySelectorAll(".box");

// let idx = 1;

// for (div of divs) {
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }

// let div = document.getElementById("box");

// console.log (div.lastElementChild);

// let body = document.body;

// console.log(body.lastElementChild);

// let para = document.querySelector(".para");

// console.log(para.setAttribute("class", "newpara"));\

// let box = document.querySelector("#box");

// box.innerText = "hello world";
// box.style.backgroundColor = "blue";
// box.style.color = "white";
// box.style.fontSize = "21px";

// let btn = document.createElement("button");
// btn.innerText = "Click me!";
// btn.style.backgroundColor = "red";
// btn.style.color = "white";

// let body = document.body;
// body.prepend(btn);

// //QUE 2

// let para = document.querySelector(".para");

// let btn = document.querySelector("#btn");
// let curr = "light";
// let body = document.body;


// btn.addEventListener("click", () => {
//     if (curr === "light") {
//         curr = "dark";
//         body.style.backgroundColor = "black";
//     } else {
//         curr = "light";
//         body.style.backgroundColor = "white";
//     }

//     console.log(curr);
// });

let div = document.querySelector("div");

let btn = div.lastElementChild;

let body = document.body;

let mode = 1;

btn.addEventListener("click", () => {
    if (mode === 1) {
        body.style.backgroundColor = "#202940";
        console.log("first mode");
        mode = 2;
        
    }else if (mode === 2) {
        body.style.backgroundColor = "#8A7650";
        console.log("second mode");     
        mode = 3;

    }else if (mode === 3) {
        body.style.backgroundColor = "#E8EDF2";
        console.log("third mode");
        mode = 4;

    } else if (mode === 4) {
        body.style.backgroundColor = "#2FA4D7";
        console.log("fourth mode");
        mode = 5;
    } else {
        body.style.backgroundColor = "#995F2F";
        console.log("fifth mode");
        mode = 1;
    }
});

