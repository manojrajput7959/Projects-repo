
// const scroll = new LocomotiveScroll({
//     el: document.querySelector('.main'),
//     smooth: true
// });




const videoCon = document.querySelector(".video-container")
const playBtn = document.querySelector(".play")

videoCon.addEventListener("mouseenter", function () {
    playBtn.style.opacity = 1
    playBtn.style.scale = 1

})


videoCon.addEventListener("mouseleave", function () {
    // alert("helll")
    playBtn.style.opacity = 0
    playBtn.style.scale = 0
})


videoCon.addEventListener("mousemove", function (dets) {
    gsap.to(playBtn, {
            left:dets.x,
           top:dets.y
    })
});


function videoAnimate() {
    gsap.from(".page-1 .video-container", {
        scale: 0.9,
        opacity: 0,
        delay: 1.3,
        duration: 0.3,
    })
}
videoAnimate();


function HoverImageAnimation(){
const hoverBoxes = document.querySelectorAll(".hover-item");
const hoverDets = document.querySelectorAll(".hover-dets");




hoverBoxes.forEach((box, index) => {
  box.addEventListener("mouseenter", () => {
   console.log("mouseenter working");
    hoverDets[index].style.height = "40%";
    hoverDets[index].style.opacity = "1";
  });

  box.addEventListener("mouseleave", () => {
    console.log("mouseleave working");
    hoverDets[index].style.height = "0";
    hoverDets[index].style.opacity = "0";
  });
});

}
HoverImageAnimation();


document.addEventListener("mousemove",function(e){
  gsap.to(".cursor",{
    left:e.x,
    top:e.y
  })
})

let CursorMove = document.querySelector(".cursor")
let CursorImg1 = document.querySelector(".scroll-img-1")
let CursorImg2 = document.querySelector(".scroll-img-2")


CursorImg1.addEventListener("mouseenter",function(){
    CursorMove.style.opacity = 1  
})


CursorImg1.addEventListener("mouseleave",function(){
  CursorMove.style.opacity = 0
})



CursorImg2.addEventListener("mouseenter",function(){
    CursorMove.style.opacity = 1 
    // CursorMove.style.BackgroundColor =   
})


CursorImg2.addEventListener("mouseleave",function(){
  CursorMove.style.opacity = 0
})


let EventPage = document.querySelectorAll("#boxBtn");
let EventPage2 = document.querySelectorAll(".Btn2");
let textBox  = document.querySelectorAll(".ShdText")
let circle = document.querySelectorAll(".Btn-circle")


EventPage.forEach((btn) => {
  btn.addEventListener("click", function () {
    let circleDiv = btn.querySelector(".Btn-circle");

    // toggle circle color
    if (circleDiv.style.backgroundColor === "black") {
      circleDiv.style.backgroundColor = "white";
    } else {
      circleDiv.style.backgroundColor = "black";
    }
    circle.style.backgroundColor === "black" ? "white" : "black";

  });


});


let DropBox = document.querySelector(".send-msg-box")
let DropDown = document.querySelector(".send-box")
     
 DropBox.addEventListener("click",() =>{
     
   DropDown.style.opacity = 1

})
    

DropBox.addEventListener("mouseleave",()=>{
  DropDown.style.opacity = 0
})

//  videoCon.addEventListener("mousemove",function(e){
//  const mouseX = e.clientX
//  const mouseY = e.clientY

//  playBtn.style.transform = `translate(${mouseX - 16}px, ${mouseY - 268}px)`;
//  playBtn.style.transform = `translate(${mouseX - 80}px, ${mouseY -100}px)`;












