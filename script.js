
// SWITCH SYSTEM
function showGame(game) {

    document.getElementById("menu").style.display = "none";
    document.getElementById("backBtn").style.display = "block";

    let area = document.getElementById("gameArea");

    // CLEAR
    area.innerHTML = "";

    // GAMES
    if (game === "rps") rps(area);
    if (game === "guess") guess(area);
    if (game === "memory") memory(area);
    if (game === "math") math(area);
    if (game === "evenodd") evenOdd(area);
    if (game === "dice") dice(area);
    if (game === "color") color(area);
    if (game === "word") word(area);
    if (game === "reaction") reaction(area);
    if (game === "tf") tf(area);
}

// BACK
function backMenu() {
    document.getElementById("menu").style.display = "block";
    document.getElementById("backBtn").style.display = "none";
    document.getElementById("gameArea").innerHTML = "";
}

//////////////////////
// 1. RPS
//////////////////////
function rps(area){
area.innerHTML = `
<h2>Rock Paper Scissors</h2>
<button onclick="play('Rock')">Rock</button>
<button onclick="play('Paper')">Paper</button>
<button onclick="play('Scissors')">Scissors</button>
<h3 id="rpsRes"></h3>
`;

window.play = function(user){
let arr=["Rock","Paper","Scissors"];
let comp=arr[Math.floor(Math.random()*3)];
let res = user===comp?"Draw":(user=="Rock"&&comp=="Scissors"||user=="Paper"&&comp=="Rock"||user=="Scissors"&&comp=="Paper")?"Win":"Lose";
document.getElementById("rpsRes").innerText=`${res} (Computer: ${comp})`;
};
}

//////////////////////
// 2. GUESS
//////////////////////
function guess(area){
let num=Math.floor(Math.random()*10)+1;
area.innerHTML=`
<h2>Guess Number (1-10)</h2>
<input id="g"><button onclick="check()">Check</button>
<h3 id="gRes"></h3>
`;

window.check=function(){
let v=+document.getElementById("g").value;
document.getElementById("gRes").innerText =
v===num?"Correct":v>num?"High":"Low";
};
}

//////////////////////
// 3. MEMORY
//////////////////////
function memory(area){
let vals=["A","A","B","B","C","C","D","D"].sort(()=>Math.random()-0.5);
let sel=[];
area.innerHTML="<h2>Memory Game</h2><div id='board'></div>";

let board=document.getElementById("board");

vals.forEach(v=>{
let d=document.createElement("button");
d.innerText="?";
d.onclick=()=>{
d.innerText=v;
sel.push({d,v});
if(sel.length==2){
setTimeout(()=>{
if(sel[0].v!==sel[1].v){
sel[0].d.innerText="?";
sel[1].d.innerText="?";
}
sel=[];
},500);
}
};
board.appendChild(d);
});
}

//////////////////////
// 4. MATH
//////////////////////
function math(area){
let a=Math.floor(Math.random()*10);
let b=Math.floor(Math.random()*10);
let ans=a+b;

area.innerHTML=`
<h2>${a}+${b} = ?</h2>
<input id="m"><button onclick="check()">Check</button>
<h3 id="mRes"></h3>
`;

window.check=function(){
document.getElementById("mRes").innerText=
+document.getElementById("m").value===ans?"Correct":"Wrong";
};
}

//////////////////////
// 5. EVEN ODD
//////////////////////
function evenOdd(area){
let n=Math.floor(Math.random()*20);
area.innerHTML=`<h2>${n}</h2><button onclick="test('even')">Even</button><button onclick="test('odd')">Odd</button><h3 id="eo"></h3>`;

window.test=function(x){
document.getElementById("eo").innerText =
(n%2===0 && x==="even")||(n%2!==0 && x==="odd")?"Correct":"Wrong";
};
}

//////////////////////
// 6. DICE
//////////////////////
function dice(area){
area.innerHTML=`<h2>Dice Game</h2><button onclick="roll()">Roll</button><h3 id="d"></h3>`;

window.roll=function(){
document.getElementById("d").innerText=Math.floor(Math.random()*6)+1;
};
}

//////////////////////
// 7. COLOR
//////////////////////
function color(area){
let colors=["red","blue","green","yellow"];
let pick=colors[Math.floor(Math.random()*4)];

area.innerHTML=`<h2>Guess Color</h2><h3>${pick}</h3>
${colors.map(c=>`<button onclick="check('${c}')">${c}</button>`).join("")}
<h3 id="cRes"></h3>`;

window.check=function(c){
document.getElementById("cRes").innerText=c===pick?"Correct":"Wrong";
};
}

//////////////////////
// 8. WORD
//////////////////////
function word(area){
let words=["apple","banana","orange"];
let w=words[Math.floor(Math.random()*3)];

area.innerHTML=`<h2>Scramble: ${w.split("").sort(()=>Math.random()-0.5).join("")}</h2>
<input id="w"><button onclick="check()">Check</button><h3 id="wRes"></h3>`;

window.check=function(){
document.getElementById("wRes").innerText=
document.getElementById("w").value===w?"Correct":"Wrong";
};
}

//////////////////////
// 9. REACTION
//////////////////////
function reaction(area){
area.innerHTML=`<h2>Wait for Green</h2><button onclick="start()">Start</button><h3 id="r"></h3>`;

window.start=function(){
setTimeout(()=>{
let start=Date.now();
document.body.style.background="green";

document.body.onclick=function(){
let time=Date.now()-start;
document.getElementById("r").innerText=time+" ms";
document.body.onclick=null;
document.body.style.background="";
};
},Math.random()*3000);
};
}

//////////////////////
// 10. TRUE FALSE
//////////////////////
function tf(area){
let q=Math.random()>0.5;
area.innerHTML=`<h2>Is JavaScript a language?</h2>
<button onclick="ans(true)">True</button>
<button onclick="ans(false)">False</button>
<h3 id="t"></h3>`;

window.ans=function(a){
document.getElementById("t").innerText=a===true?"Correct":"Wrong";
};
}