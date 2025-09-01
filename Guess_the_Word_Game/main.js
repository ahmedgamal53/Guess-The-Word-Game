let gamename= "Guess The Word";

document.querySelector("h1").innerHTML=gamename;

document.querySelector("footer").innerHTML=`${gamename} Game Created By Ahmed Gamal`;

// setting game options

let numbersofrtries=6
let numbersofrletters=6
let currenttry=1
let numberofhints=2

//manage words
let wordtoguss=""
const words=["Create","Update","Delete","Master","Branch","Mainly","Elzero","School"]
wordtoguss=words[Math.floor(Math.random()*words.length)].toLowerCase()

let messagearea=document.querySelector(".message")

//manage hints
document.querySelector(".hint span").innerHTML=numberofhints
const gethintbutton=document.querySelector(".hint")
gethintbutton.addEventListener("click",gethint)


function generateinput(){
    let inputscontainer=document.querySelector(".inputs")

for(let i=1;i<=numbersofrtries;i++){

const trydiv=document.createElement("div")
trydiv.classList.add(`try-${i}`)
trydiv.innerHTML=`<span>Try ${i}</span>`

if(i !== 1)trydiv.classList.add("disabled-inputs")
//creat inputs
for(let j=1; j<=numbersofrletters;j++){
    let input=document.createElement("input")
    input.type="text"
    input.id=`guess-${i}-letter-${j}`
    input.setAttribute("maxlength","1")
    trydiv.appendChild(input)
    
}
inputscontainer.appendChild(trydiv)

}
inputscontainer.children[0].children[1].focus();

//disable All inputs except first one

const inputindisable=document.querySelectorAll(".disabled-inputs input")
inputindisable.forEach((input)=>{
input.disabled=true
})

const inputs=document.querySelectorAll("input")
inputs.forEach((input)=>{
    input.addEventListener("input",(e)=>{
        e.target.value=e.target.value.toUpperCase();
// const nextinput=inputs[index + 1];
// if(nextinput) nextinput.focus()

    })

    
    input.addEventListener("keydown",(e)=>{
const currentindex=Array.from(inputs).indexOf(e.target);

if(e.key==="ArrowRight"){
    const nextinput=currentindex + 1
if(nextinput < inputs.length){
    inputs[nextinput].focus()
}
}
if(e.key==="ArrowLeft"){
    const previnput=currentindex - 1
if(previnput >=0){
    inputs[previnput].focus()
}
}
    })
})
}
    console.log(wordtoguss)

const gussbutton=document.querySelector(".check")

gussbutton.addEventListener("click",handlegusses)

function handlegusses(){
    let successguess =true

for(let i=0 ;i<numbersofrletters;i++){
    const inputfield=document.querySelector(`#guess-${currenttry}-letter-${i+1}`)
const letter=inputfield.value.toLowerCase()
const actualletter=wordtoguss[ i ]
//game logic
if(letter === actualletter){
    inputfield.classList.add("yes-in-place")
}else if(wordtoguss.includes(letter) && letter !==""){
    inputfield.classList.add("not-in-place")
    successguess=false
}else{
    inputfield.classList.add("no")
    successguess=false
}
}
//check if user win or lose
if(successguess){
    messagearea.innerHTML=`you Win The Word Is <span> ${wordtoguss} </span>`

let alltries=document.querySelectorAll(".inputs > div")
alltries.forEach((trydiv)=>{
    trydiv.classList.add("disabled-inputs")
})
gussbutton.disabled=true
    gethintbutton.disabled=true

}
else{
document.querySelector(`.try-${currenttry}`).classList.add("disabled-inputs");
const currentinput=document.querySelectorAll(`.try-${currenttry} input`)
currentinput.forEach(input=>{
input.disabled=true
})

currenttry++;

const nextinput=document.querySelectorAll(`.try-${currenttry} input`)
nextinput.forEach(input=>{
    input.disabled=false
})

let el=document.querySelector(`.try-${currenttry}`)
if(el){
    document.querySelector(`.try-${currenttry} `).classList.remove("disabled-inputs")
    el.children[1].focus()
}
else{
    gussbutton.disabled=true
    gethintbutton.disabled=true
    messagearea.innerHTML=`You Lose Word Is <span>${wordtoguss}</span>`
}
}
}

function gethint(){

if(numberofhints>0){
    numberofhints--;
    document.querySelector(".hint span").innerHTML=numberofhints
}
if(numberofhints===0){
    gethintbutton.disabled=true
}

const enabledinput=document.querySelectorAll("input:not([disabled])")

const emptyenabledinput=Array.from(enabledinput).filter(input=>input.value==="")

if(emptyenabledinput.length>0){
const randomindex=Math.floor(Math.random()*emptyenabledinput.length)
const randominput=emptyenabledinput[randomindex]
console.log(randominput)
const indextofill=Array.from(enabledinput).indexOf(randominput)
console.log(indextofill)
if(indextofill !==-1){
    randominput.value=wordtoguss[indextofill].toUpperCase()
}
}
}

function handelbackspace(event){
    if(event.key==="Bachspace"){
const inputs=document.querySelectorAll("input:not([disabled])")
const currentindex=Array.from(inputs).indexOf(document.activeElement)

if(currentindex>0){
const currentinput=inputs[currentindex]
const previnput=inputs[currentindex-1]

currentinput.value=""
previnput.value=""
previnput.focus()

}
    }

}

document.addEventListener("keydown",handelbackspace)

window.onload=function(){
    generateinput()
}
