
let gameArea = document.getElementById("gameArea");

// MENU SWITCH
function showGame(game) {
    document.getElementById("menu").style.display = "none";
    document.getElementById("backBtn").style.display = "block";
    gameArea.innerHTML = "";

    if (game === "rps") rps();
    if (game === "guess") guess();
    if (game === "memory") memory();
    if (game === "math") math();
    if (game === "evenodd") evenOdd();
    if (game === "dice") dice();
    if (game === "color") color();
    if (game === "word") word();
    if (game === "reaction") reaction();
    if (game === "tf") tf();
}

// BACK
function backMenu() {
    document.getElementById("menu").style.display = "block";
    document.getElementById("backBtn").style.display = "none";
    gameArea.innerHTML = "";
}

////////////////////////
// 1. RPS
////////////////////////
function rps() {
gameArea.innerHTML = `
<h2>Rock Paper Scissors</h2>
<button onclick="rpsPlay('Rock')">Rock</button>
<button onclick="rpsPlay('Paper')">Paper</button>
<button onclick="rpsPlay('Scissors')">Scissors</button>
<h3 id="rpsRes"></h3>
`;
}

function rpsPlay(user) {
let c = ["Rock","Paper","Scissors"][Math.floor(Math.random()*3)];

let res =
(user===c)?"Draw":
(user==="Rock"&&c==="Scissors")||
(user==="Paper"&&c==="Rock")||
(user==="Scissors"&&c==="Paper")
?"Win":"Lose";

document.getElementById("rpsRes").innerText =
`Computer: ${c} → ${res}`;
}

////////////////////////
// 2. GUESS NUMBER
////////////////////////
let rand;

function guess() {
rand = Math.floor(Math.random()*10)+1;

gameArea.innerHTML = `
<h2>Guess Number (1-10)</h2>
<input id="g">
<button onclick="checkGuess()">Check</button>
<h3 id="gRes"></h3>
`;
}

function checkGuess() {
let v = +document.getElementById("g").value;

document.getElementById("gRes").innerText =
v===rand ? "Correct!" : v>rand ? "Too High" : "Too Low";
}

////////////////////////
// 3. MEMORY GAME
////////////////////////
function memory() {

let vals = ["A","A","B","B","C","C","D","D"]
.sort(()=>Math.random()-0.5);

let sel = [];

gameArea.innerHTML = `<h2>Memory Game</h2><div id="board"></div>`;

let board = document.getElementById("board");

vals.forEach(v => {

let b = document.createElement("button");
b.innerText = "?";

b.onclick = () => {
b.innerText = v;
sel.push({b,v});

if(sel.length === 2) {
setTimeout(()=>{

if(sel[0].v !== sel[1].v) {
sel[0].b.innerText = "?";
sel[1].b.innerText = "?";
}

sel = [];

},500);
}
};

board.appendChild(b);
});
}

////////////////////////
// 4. MATH
////////////////////////
let mathAns;

function math() {
let a = Math.floor(Math.random()*10);
let b = Math.floor(Math.random()*10);

mathAns = a+b;

gameArea.innerHTML = `
<h2>${a} + ${b} = ?</h2>
<input id="m">
<button onclick="checkMath()">Check</button>
<h3 id="mRes"></h3>
`;
}

function checkMath() {
let v = +document.getElementById("m").value;

document.getElementById("mRes").innerText =
v===mathAns ? "Correct" : "Wrong";
}

////////////////////////
// 5. EVEN ODD
////////////////////////
function evenOdd() {
let n = Math.floor(Math.random()*20);

gameArea.innerHTML = `
<h2>${n}</h2>
<button onclick="eo('even')">Even</button>
<button onclick="eo('odd')">Odd</button>
<h3 id="eoRes"></h3>
`;
}

function eo(x) {
let n = parseInt(document.querySelector("h2").innerText);

document.getElementById("eoRes").innerText =
(n%2===0 && x==="even") || (n%2!==0 && x==="odd")
? "Correct" : "Wrong";
}

////////////////////////
// 6. DICE
////////////////////////
function dice() {
gameArea.innerHTML = `
<h2>Dice Roll</h2>
<button onclick="roll()">Roll</button>
<h3 id="dRes"></h3>
`;
}

function roll() {
document.getElementById("dRes").innerText =
Math.floor(Math.random()*6)+1;
}

////////////////////////
// 7. COLOR GUESS
////////////////////////
function color() {
let colors = ["Red","Blue","Green","Yellow"];
let pick = colors[Math.floor(Math.random()*4)];

gameArea.innerHTML = `
<h2>Guess Color: ${pick}</h2>
${colors.map(c=>`<button onclick="cg('${c}')">${c}</button>`).join("")}
<h3 id="cRes"></h3>
`;
}

function cg(c) {
let target = document.querySelector("h2").innerText.split(": ")[1];

document.getElementById("cRes").innerText =
c===target ? "Correct" : "Wrong";
}

////////////////////////
// 8. WORD SCRAMBLE
////////////////////////
function word() {
let w = ["apple","banana","orange"][Math.floor(Math.random()*3)];
let s = w.split("").sort(()=>Math.random()-0.5).join("");

gameArea.innerHTML = `
<h2>${s}</h2>
<input id="w">
<button onclick="ws()">Check</button>
<h3 id="wRes"></h3>
`;

window.wordAns = w;
}

function ws() {
let v = document.getElementById("w").value;

document.getElementById("wRes").innerText =
v===window.wordAns ? "Correct" : "Wrong";
}

////////////////////////
// 9. REACTION
////////////////////////
function reaction() {

gameArea.innerHTML = `
<h2>Wait for Green...</h2>
<button onclick="startR()">Start</button>
<h3 id="rRes"></h3>
`;

}

function startR() {
setTimeout(()=>{

let start = Date.now();
document.body.style.background = "green";

document.body.onclick = () => {
let time = Date.now()-start;
document.getElementById("rRes").innerText = time+" ms";

document.body.onclick = null;
document.body.style.background = "#0f172a";
};

},Math.random()*3000);
}

////////////////////////
// 10. TRUE FALSE
////////////////////////
function tf() {

let ans = Math.random()>0.5;

gameArea.innerHTML = `
<h2>JavaScript is a programming language?</h2>
<button onclick="tfAns(true)">True</button>
<button onclick="tfAns(false)">False</button>
<h3 id="tfRes"></h3>
`;

window.tfCorrect = ans;
}

function tfAns(v) {
document.getElementById("tfRes").innerText =
v===window.tfCorrect ? "Correct" : "Wrong";
}