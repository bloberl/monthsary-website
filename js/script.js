// ===============================
// GSAP
// ===============================
gsap.registerPlugin(ScrollTrigger);

// ===============================
// LOADER
// ===============================
window.addEventListener("load", () => {

    setTimeout(() => {

        gsap.to("#loader", {
            opacity: 0,
            duration: 1,
            onComplete() {
                document.getElementById("loader").style.display = "none";
            }
        });

    }, 2000);

});

// ===============================
// PASSWORD
// ===============================
const unlockBtn = document.getElementById("unlockBtn");
const passwordScreen = document.getElementById("password-screen");
const website = document.getElementById("website");

unlockBtn.addEventListener("click", () => {

    const month = document.getElementById("month").value.trim().toLowerCase();
    const day = document.getElementById("day").value.trim();
    const year = document.getElementById("year").value.trim();

    if(month === "december" && day === "17" && year === "2025"){

        gsap.to(passwordScreen,{
            opacity:0,
            duration:1,
            onComplete(){

                passwordScreen.style.display="none";
                website.style.display="block";

                animateHero();
                updateCounter();
                setInterval(updateCounter,1000);

            }
        });

    }else{

        gsap.fromTo(".password-card",
        {x:-10},
        {
            x:10,
            repeat:5,
            yoyo:true,
            duration:.08
        });

        document.getElementById("errorMessage").textContent =
        "That's not the date our story began ❤️";

    }

});

// ===============================
// HERO
// ===============================
function animateHero(){

    gsap.from(".hero-date",{
        y:40,
        opacity:0,
        duration:1
    });

    gsap.from(".hero h1",{
        y:70,
        opacity:0,
        duration:1.2,
        delay:.2
    });

    gsap.from(".hero h2",{
        y:40,
        opacity:0,
        duration:1,
        delay:.5
    });

    gsap.from(".hero-description",{
        opacity:0,
        duration:1,
        delay:.8
    });

    gsap.from(".hero-button",{
        scale:.8,
        opacity:0,
        duration:.8,
        delay:1
    });

}

// ===============================
// MUSIC
// ===============================
const startBtn = document.getElementById("startStory");
const music = document.getElementById("bgMusic");

startBtn.addEventListener("click", async ()=>{

    try{

        music.volume=.5;
        await music.play();

    }catch(err){

        console.log(err);

    }

    document.querySelector(".journey").scrollIntoView({
        behavior:"smooth"
    });

});

// ===============================
// RELATIONSHIP COUNTER
// ===============================
const startDate = new Date("2025-12-17T00:00:00");

function updateCounter(){

    const now = new Date();

    let months =
        (now.getFullYear()-startDate.getFullYear())*12 +
        (now.getMonth()-startDate.getMonth());

    if(now.getDate()<startDate.getDate()){
        months--;
    }

    const diff = now-startDate;

    const days=Math.floor(diff/(1000*60*60*24));
    const hours=Math.floor(diff/(1000*60*60))%24;
    const minutes=Math.floor(diff/(1000*60))%60;
    const seconds=Math.floor(diff/1000)%60;

    document.getElementById("months").textContent=months;
    document.getElementById("monthsFinal").textContent=months;
    document.getElementById("days").textContent=days;
    document.getElementById("hours").textContent=hours;
    document.getElementById("minutes").textContent=minutes;
    document.getElementById("seconds").textContent=seconds;

}

// ===============================
// TIMELINE
// ===============================
gsap.utils.toArray(".timeline-card").forEach(card=>{

    gsap.from(card,{
        scrollTrigger:{
            trigger:card,
            start:"top 80%"
        },
        y:80,
        opacity:0,
        duration:1
    });

});

// ===============================
// LETTER
// ===============================
const message = `Hi babyy!! Happy 7th Monthsary to uss:)) hehehe I am 
very happy and always grateful to you for choosing us everyday.. anyways baby, 
tbh this was the hardest thing that I made as a surprise gift of our monthsary babe😆 
imagine making a website with zero knowledge and exp of coding or making a website HAHAHAH.. 
but I made it finally:)) I spent around 1 day and a half making this website.. just 
made it through deep research and tutorials😚 it was a very difficult and challenging 
experience, but it was worth it upon seeing my progress.. I hope you like it btw.. 
anw baby.. we are 7 months in!! that means we get to see each other soon na hehehe.. 
very excited to see you soon baby.. I hope and wish our trip to Cebu will be successful 
hehehe manifesting 🙏 thank you baby for always fighting for us, and for always making 
our relationship as healthy as possible:)) thank you for the love, the care, and pure 
and genuine intentions that you always give to me🩷 for these past months, I apologize 
for all of my shortcomings and mistakes that I did to you and to us, and I always strive 
and try my best every single day to be the best version of man that you deserve. Thank you 
for the chances baby, and I will never waste these chances:) hehehe anw.. even though I 
say it every day, but I just want to remind you that I love you always and everyday… I 
really miss you so much, and I hope to see you again soonest😊 Thank you for being one of 
my motivations to always keep moving forward, and also for support that you have given to me.
 Also, promise me to keep on pursuing your dreams, okay? I will always continue support you, 
 even if we are not together always kase ldr ahhahaha.. I love you always okay? I hope you 
 always remember that, and I do hope that I am loving you and treating you right in these 
 past 7 months… if anything bothers you baby, don’t hesitate to tell me okay?😚 as I always 
 say, it should be always us both against the problem. Anyways, see you soonest baby. 
 
 Happy 7th Monthsary ulit, and I love you always🩷 mwamwa 
 
 Love -Erlino🫶

❤️`;

const envelope=document.getElementById("envelope");
const seal=document.getElementById("seal");
const typedLetter=document.getElementById("typed-letter");

let typed=false;

envelope.addEventListener("click",()=>{

    seal.style.transform="translateX(-50%) scale(0)";

    setTimeout(()=>{
        envelope.classList.add("open");
    },400);

    if(typed) return;

    typed=true;

    let i=0;

    function type(){

        if(i>=message.length) return;

        typedLetter.innerHTML+=message.charAt(i);

        i++;

        setTimeout(type,35);

    }

    setTimeout(type,700);

});

// ===============================
// FINAL SECTION
// ===============================
gsap.timeline({

    scrollTrigger:{
        trigger:".final-scene",
        start:"top center"
    }

})

.from(".final-content",{
    opacity:0,
    y:100,
    duration:1.3
})

.from(".ending-photo",{
    opacity:0,
    scale:.8,
    duration:1
},"-=.5")

.from(".ending-quote",{
    opacity:0,
    y:30,
    duration:.8
},"-=.4")

.from(".ending-signature",{
    opacity:0,
    y:30,
    duration:.8
},"-=.4");

// ===============================
// FLOATING HEARTS
// ===============================
setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="floating-heart";
    heart.innerHTML="💗";
    heart.style.left=Math.random()*100+"%";

    document.querySelector(".final-content").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

},2500);
const hearts=["❤️","💖","💕","💗","💞"];

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML=
        hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left=Math.random()*95+"%";

    heart.style.fontSize=(18+Math.random()*20)+"px";

    document.querySelector(".final-content").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },9000);

},700);
const stars=document.querySelector(".stars");

for(let i=0;i<150;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*5+"s";

    stars.appendChild(star);

}
const photo=document.querySelector(".ending-photo");

for(let i=0;i<25;i++){

    const s=document.createElement("div");

    s.className="sparkle";

    s.innerHTML="✨";

    s.style.left=Math.random()*280-20+"px";

    s.style.top=Math.random()*280-20+"px";

    s.style.position="absolute";

    s.style.animationDelay=Math.random()*2+"s";

    photo.appendChild(s);

}
setInterval(()=>{

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"%";

    document.querySelector(".final-scene").appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },12000);

},1800);
ScrollTrigger.create({

    trigger:".final-scene",

    start:"top center",

    onEnter:()=>{

        let fade=setInterval(()=>{

            if(music.volume>0.15){

                music.volume-=0.02;

            }else{

                clearInterval(fade);

            }

        },300);

    }

});
gsap.to(".final-ending",{

    scrollTrigger:{

        trigger:".final-ending",

        start:"top 85%"

    },

    opacity:1,

    duration:2,

    y:-20

});