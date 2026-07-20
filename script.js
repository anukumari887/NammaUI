 const locomotiveScroll = new LocomotiveScroll();

let btn = document.querySelector(".slide")
let mode = document.querySelector(".mode")
let std = document.querySelector(".std")
let talk = document.querySelector(".talk")
let nav = document.querySelector(".navbar")
let think = document.querySelector(".think")
let design = document.querySelector(".design")
let mouse = document.querySelector(".mouse")
let wrapper = document.querySelector(".wrapper")
let point = document.querySelector(".point")
let hero = document.querySelector(".hero")
let never = document.querySelector(".never")

let image  = document.querySelector(".image");
const img = document.querySelectorAll(".pic");
let txt = document.querySelector(".swap1");
 let imgstop;
 let prev;
 let count = 0;


txt.addEventListener("mouseenter", () => {
     image.style.visibility = "visible";
     
      imgstop =  setInterval(() => {
            img.forEach(element => {
                   element.style.top = "100%"
                   element.style.display = "block"
            });
             img[count].style.top = "10%"
            console.log(count);
            console.log(img[count]);
             count++;
             
    if(count == 5){
        count = 0;
    }

}, 400);
})

txt.addEventListener("mouseleave", () => { 
          clearInterval(imgstop);
          image.style.visibility = "hidden";
})


let gallary  = document.querySelector(".gallary");
const galy = document.querySelectorAll(".galy");
let swap2 = document.querySelector(".swap2");
 let galystop;
 let back;
 let cnt = 0;


swap2.addEventListener("mouseenter", () => {
     gallary.style.visibility = "visible";
     
      galystop =  setInterval(() => {
            galy.forEach(ele => {
                   ele.style.top = "100%"
                   ele.style.display = "block"
            });
             galy[cnt].style.top = "10%"
            console.log(cnt);
            console.log(img[cnt]);
             cnt++;
             
    if(cnt == 5){
        cnt = 0;
    }

}, 400);
})

swap2.addEventListener("mouseleave", () => { 
          clearInterval(galystop);
          gallary.style.visibility = "hidden";
})


let flag = false
btn.addEventListener("click",()=>{
    if(!flag){
        design.style.transform = "rotate(25deg)"
        design.style.top = "-100%"
        btn.innerText = "close"
        design.style.transformOrigin = "top left"
        flag = true
    }
    else {
        design.style.top = "-200%"
         design.style.transform = "rotate(0deg)"
         btn.innerText = "open"
         flag = false
    }
})

mode.addEventListener("click",()=>{
    if(!flag){
        think.style.backgroundColor = "black"
        // design.style.backgroundColor = "rgb(48, 45, 45)"
        mode.innerTEXT = "DARK MODE"
        mode.style.color = "white"
        btn.style.color = "white"
        std.style.color = "white"
        talk.style.color = "white"
        think.style.color = "white"
        flag = true
    }
    else {
        think.style.backgroundColor = "white"
        // design.style.backgroundColor = "white"
        mode.innerTEXT = "LIGHT MODE"
        mode.style.color = "black"
        btn.style.color = "black"
        std.style.color = "black"
        talk.style.color = "black"
        think.style.color = "black"

         flag = false
    }
})
        think.addEventListener("mousemove",(dets)=>{
        mouse.style.left = dets.x + "px"
        mouse.style.top = dets.y + "px"
        mouse.style.visibility = "visible"
})

   design.addEventListener("mousemove",(dets)=>{
        mouse.style.left = dets.x + "px"
        mouse.style.top = dets.y + "px"
         mouse.style.visibility = "visible"
})

 think.addEventListener("mouseleave",(dets)=>{
            mouse.style.zIndex = "0";
        mouse.style.visibility = "hidden"
})

   design.addEventListener("mouseleave",(dets)=>{
      mouse.style.zIndex = "0";
         mouse.style.visibility = "hidden"
})


think.addEventListener("mousemove", (a)=>{
     point.style.zIndex = "0"
    point.style.backgroundColor ="white"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
   point.style.opacity = "0"
   point.style.width = "20px"
})
design.addEventListener("mousemove", (a)=>{
     point.style.zIndex = "0"
    point.style.backgroundColor ="white"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
   point.style.opacity = "0"
   point.style.width = "20px"
})

hero.addEventListener("mousemove", (a)=>{
    point.style.backgroundColor ="blue"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
    point.style.opacity = "1"
    point.style.width = "20px"
})

nav.addEventListener("mousemove", (a)=>{
    point.style.zIndex = "995"
    point.style.backgroundColor ="blue"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
    point.style.opacity = "1"
    point.style.width = "20px"
})
hero.addEventListener("mousemove", (a)=>{
    point.style.zIndex = "0"
//     point.style.backgroundColor ="blue"
//    point.style.left = a.x + "px"
//    point.style.top = a.y + "px"
    point.style.opacity = "0"
})

never.addEventListener("mousemove", (a)=>{
    point.style.zIndex = "995"
    point.style.backgroundColor ="blue"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
    point.style.opacity = "1"
    point.style.width = "20px"
})
let play = document.querySelector(".play .select")
let playground = document.querySelector(".play h1")
play.addEventListener("mousemove", (a)=>{
    point.style.zIndex = "995"
    point.style.backgroundColor ="blue"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
    point.style.opacity = "1"
     point.style.width = "20px"
})
playground.addEventListener("mousemove", (a)=>{
    point.style.zIndex = "995"
    point.style.backgroundColor ="blue"
   point.style.left = a.x + "px"
   point.style.top = a.y + "px"
    point.style.opacity = "1"
    point.style.width = "80px"
})

let w1 = document.querySelector(".w1");
let fw1 = document.querySelector(".fw1");
let fo1 = document.querySelector(".fo1");
let wh1 = document.querySelector(".w1 h1");

let w2 = document.querySelector(".w2");
let fw2 = document.querySelector(".fw2");
let fo2 = document.querySelector(".fo2");
let wh2 = document.querySelector(".w2 h1");

let w3 = document.querySelector(".w3");
let fw3 = document.querySelector(".fw3");
let fo3 = document.querySelector(".fo3");
let wh3 = document.querySelector(".w3 h1");

let w4 = document.querySelector(".w4");
let fw4 = document.querySelector(".fw4");
let fo4 = document.querySelector(".fo4");
let wh4 = document.querySelector(".w4 h1");

let w5 = document.querySelector(".w5");
let fw5 = document.querySelector(".fw5");
let fo5 = document.querySelector(".fo5");
let wh5 = document.querySelector(".w5 h1");

let w6 = document.querySelector(".w6");
let fw6 = document.querySelector(".fw6");
let fo6 = document.querySelector(".fo6");
let wh6 = document.querySelector(".w6 h1");

let w7 = document.querySelector(".w7");
let fw7 = document.querySelector(".fw7");
let fo7 = document.querySelector(".fo7");
let wh7 = document.querySelector(".w7 h1");

w1.addEventListener("mouseenter", () => {
    fw1.style.visibility = "visible";
    fo1.style.visibility = "visible";
    wh1.style.zIndex = "9";
    wh2.style.color = "gray";
    wh3.style.color = "gray";
    wh4.style.color = "gray";
    wh5.style.color = "gray";
    wh6.style.color = "gray";
    wh7.style.color = "gray";
})

w1.addEventListener("mouseleave", () => {
    fw1.style.visibility = "hidden";
    fo1.style.visibility = "hidden";
    wh1.style.zIndex = "0";
    wh2.style.color = "black";
    wh3.style.color = "black";
    wh4.style.color = "black";
    wh5.style.color = "black";
    wh6.style.color = "black";
    wh7.style.color = "black";
})

w2.addEventListener("mouseenter", () => {
    fw2.style.visibility = "visible";
    fo2.style.visibility = "visible";
    wh1.style.color = "gray";
    wh2.style.zIndex = "9";
    wh3.style.color = "gray";
    wh4.style.color = "gray";
    wh5.style.color = "gray";
    wh6.style.color = "gray";
    wh7.style.color = "gray";
})

w2.addEventListener("mouseleave", () => {
    fw2.style.visibility = "hidden";
    fo2.style.visibility = "hidden";
    wh1.style.color = "black";
    wh2.style.zIndex = "0";
    wh3.style.color = "black";
    wh4.style.color = "black";
    wh5.style.color = "black";
    wh6.style.color = "black";
    wh7.style.color = "black";
})

w3.addEventListener("mouseenter", () => {
    fw3.style.visibility = "visible";
    fo3.style.visibility = "visible";
    wh2.style.color = "gray";
    wh1.style.color = "gray";
    wh3.style.zIndex = "9";
    wh4.style.color = "gray";
    wh5.style.color = "gray";
    wh6.style.color = "gray";
    wh7.style.color = "gray";
})

w3.addEventListener("mouseleave", () => {
    fw3.style.visibility = "hidden";
    fo3.style.visibility = "hidden";
    wh2.style.color = "black";
    wh1.style.color = "black";
    wh3.style.zIndex = "0";
    wh4.style.color = "black";
    wh5.style.color = "black";
    wh6.style.color = "black";
    wh7.style.color = "black";
})

w4.addEventListener("mouseenter", () => {
    fw4.style.visibility = "visible";
    fo4.style.visibility = "visible";
    wh2.style.color = "gray";
    wh3.style.color = "gray";
    wh1.style.color = "gray";
    wh4.style.zIndex = "9";
    wh5.style.color = "gray";
    wh6.style.color = "gray";
    wh7.style.color = "gray";
})

w4.addEventListener("mouseleave", () => {
    fw4.style.visibility = "hidden";
    fo4.style.visibility = "hidden";
    wh2.style.color = "black";
    wh3.style.color = "black";
    wh1.style.color = "black";
    wh4.style.zIndex = "0";
    wh5.style.color = "black";
    wh6.style.color = "black";
    wh7.style.color = "black";
})

w5.addEventListener("mouseenter", () => {
    fw5.style.visibility = "visible";
    fo5.style.visibility = "visible";
    wh2.style.color = "gray";
    wh3.style.color = "gray";
    wh4.style.color = "gray";
    wh1.style.color = "gray";
    wh5.style.zIndex = "9";
    wh6.style.color = "gray";
    wh7.style.color = "gray";
})

w5.addEventListener("mouseleave", () => {
    fw5.style.visibility = "hidden";
    fo5.style.visibility = "hidden";
    wh2.style.color = "black";
    wh3.style.color = "black";
    wh4.style.color = "black";
    wh1.style.color = "black";
    wh5.style.zIndex = "0";
    wh6.style.color = "black";
    wh7.style.color = "black";
})

w6.addEventListener("mouseenter", () => {
    fw6.style.visibility = "visible";
    fo6.style.visibility = "visible";
    wh2.style.color = "gray";
    wh3.style.color = "gray";
    wh4.style.color = "gray";
    wh5.style.color = "gray";
    wh1.style.color = "gray";
    wh6.style.zIndex = "9";
    wh7.style.color = "gray";
})

w6.addEventListener("mouseleave", () => {
    fw6.style.visibility = "hidden";
    fo6.style.visibility = "hidden";
    wh2.style.color = "black";
    wh3.style.color = "black";
    wh4.style.color = "black";
    wh5.style.color = "black";
    wh1.style.color = "black";
    wh6.style.zIndex = "0";
    wh7.style.color = "black";
})

w7.addEventListener("mouseenter", () => {
    fw7.style.visibility = "visible";
    fo7.style.visibility = "visible";
    wh2.style.color = "gray";
    wh3.style.color = "gray";
    wh4.style.color = "gray";
    wh5.style.color = "gray";
    wh6.style.color = "gray";
    wh1.style.color = "gray";
    wh7.style.zIndex = "9";
})

w7.addEventListener("mouseleave", () => {
    fw7.style.visibility = "hidden";
    fo7.style.visibility = "hidden";
    wh2.style.color = "black";
    wh3.style.color = "black";
    wh4.style.color = "black";
    wh5.style.color = "black";
    wh6.style.color = "black";
    wh1.style.color = "black";
    wh7.style.zIndex = "0";
})