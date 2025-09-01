let numbersofrtries=6
let numbersofrletters=6
let currenttry=1

//manage words
let wordtoguss=""
const words=["Create","Update","Delete","Master","Branch","Mainly","Elzero","School"]
wordtoguss=words[Math.floor(Math.random()*words.length)].toLowerCase()

let messagearea=document.querySelector(".message")


function generateinput(){
    let inputscontainer=document.querySelector(".inputs")
for(let i=1;i<=numbersofrtries;i++){

const trydiv=document.createElement("div")
trydiv.classList.add(`try-${i}`)
trydiv.innerHTML=`<span>Try ${i} </span>`

if(i !==1){
    trydiv.classList.add("disabled-inputs")
}
for(let j=1;j<=numbersofrletters;j++){
const input=document.createElement("input")
input.type="text"
    input.id=`guess-${i}-letter-${j}`
input.setAttribute("maxlength","1")
trydiv.appendChild(input)
}

inputscontainer.appendChild(trydiv)


}

inputscontainer.children[0].children[1].focus()

const inputindisable=document.querySelectorAll(".disabled-inputs input")
inputindisable.forEach(input=>{
    input.disabled=true
})

const inputs=document.querySelectorAll("input")

inputs.forEach(inpu=>{
inpu.addEventListener("input",e=>{
    e.target.value=e.target.value.toUpperCase()
})

inpu.addEventListener("keydown",e=>{

const currentindex=Array.from(inputs).indexOf(e.target)

if(e.key==="ArrowRight"){
    const nextinput= currentindex + 1
    if(nextinput<inputs.length){
        inputs[nextinput].focus()
    }
}
if(e.key==="ArrowLeft"){
    const precinput= currentindex - 1
    if(precinput>=0){
        inputs[precinput].focus()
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

        for(let i=0; i<numbersofrletters;i++){
            const inputfield=document.querySelector(`#guess-${currenttry}-letter-${i+1}`)
const letter=inputfield.value.toLowerCase()
            const actualletter=wordtoguss[i]
if(letter===actualletter){
    inputfield.classList.add("yes-in-place")
}else if(wordtoguss.includes(letter) && letter!==""){
    inputfield.classList.add("not-in-place")
     successguess=false
}else{
    inputfield.classList.add("no")
     successguess=false
}
        }
        if(successguess){
                messagearea.innerHTML=`you Win The Word Is <span> ${wordtoguss} </span>`
            const inputs=document.querySelectorAll(".inputs > div")
            inputs.forEach(input=>{
                input.classList.add("disabled-inputs")
            })
            gussbutton.disabled=true
        }else{
            document.querySelector(`.try-${currenttry}`).classList.add("disabled-inputs")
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
    messagearea.innerHTML=`You Lose Word Is <span>${wordtoguss}</span>`

}

        }
}



window.onload=function(){
    generateinput()
}