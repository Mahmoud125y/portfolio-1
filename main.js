var typed = new Typed(".text", {
    Strings: ["Frontend Developr" , "YouTuber" , "Web Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});



let toUp = document.querySelector('.fa-arrow-up')

window.addEventListener('scroll' , function(){
    if( window.scrollY >= 600 ){
        toUp.style.opacity = 1
        toUp.style.visibility = 'visible'
        toUp.style.bottom = '30px'
    }else {
        toUp.style.opacity = 0
        toUp.style.visibility = 'hidden'
        toUp.style.bottom = '1000px'
    }
})

toUp.addEventListener( 'click' , function(){
    window.scrollTo({
        top:0,
        behavior : 'smooth'
    })
} );


const navbar = document.querySelector(".navbar");
const links = navbar.querySelectorAll("a");
const indicator = document.querySelector(".indicator");

/* ================= INDICATOR ================= */

links.forEach(link=>{
  link.addEventListener("mouseenter",()=>{
    const rect = link.getBoundingClientRect();
    const parentRect = navbar.getBoundingClientRect();

    indicator.style.width = rect.width + "px";
    indicator.style.left = rect.left - parentRect.left + "px";
  });

  /* 3D tilt + particles */
  link.addEventListener("mousemove",(e)=>{
    const rect = link.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;

    link.style.transform = 
      `rotateY(${x/12}deg) rotateX(${-y/12}deg) scale(1.1)`;

    /* create particle */
    if(Math.random() > 0.7){
      const particle = document.createElement("span");
      particle.classList.add("particle");
      particle.style.left = (e.clientX - rect.left) + "px";
      particle.style.top = (e.clientY - rect.top) + "px";
      navbar.appendChild(particle);
      setTimeout(()=>particle.remove(),1000);
    }
  });

  link.addEventListener("mouseleave",()=>{
    link.style.transform="rotateY(0) rotateX(0) scale(1)";
  });
});

/* ================= PARALLAX ================= */

document.addEventListener("mousemove",(e)=>{
  const x = (window.innerWidth/2 - e.clientX)/60;
  const y = (window.innerHeight/2 - e.clientY)/60;
  navbar.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});












