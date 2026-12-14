let counter =document.querySelector(".Seconds");
let munite =document.querySelector(".m")
let hour=document.querySelector(".h")
let days=document.querySelector(".d")
setInterval(function(){
    counter.innerHTML=+counter.innerHTML+1
    if(+counter.innerHTML === 60){
        counter.innerHTML = +counter.innerHTML-60
        munite.innerHTML=+munite.innerHTML+1
        if(+munite.innerHTML===60){
            munite.innerHTML= 0
            hour.innerHTML=+hour.innerHTML+1
            if(+hour.innerHTML===24){
                hour.innerHTML= 0
                days.innerHTML=+days.innerHTML+1
            }
        } 
    }
},1000)
let buttonUp = document.querySelector(".landing .button button");
let bodyBtton = document.querySelector(".landing .button");
window.onscroll =function(){
    if(scrollY>=1000){
    buttonUp.style.display="block"
}else{
    buttonUp.style.display="none"
}
}
bodyBtton.onclick=function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
}
