const words = [
"Flutter Developer",
"AI Engineer",
"Web Developer",
"UI Designer"
];

let i = 0;
let j = 0;
let deleting = false;

const typing =
document.getElementById("typing");

function typeEffect(){

const current = words[i];

if(!deleting){
j++;
}else{
j--;
}

typing.textContent =
current.substring(0,j);

if(j === current.length){
deleting = true;

setTimeout(typeEffect,1000);
return;
}

if(j === 0){
deleting = false;
i = (i + 1) % words.length;
}

setTimeout(
typeEffect,
deleting ? 50 : 100
);

}

typeEffect();

window.addEventListener(
"scroll",
() => {

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

const top =
card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
card.style.opacity = "1";
card.style.transform =
"translateY(0)";
}

});

}
);

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("light-theme");

if(document.body.classList.contains("light-theme")){
localStorage.setItem("theme","light");
}else{
localStorage.setItem("theme","dark");
}

});

window.addEventListener("load",()=>{

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "light"){
document.body.classList.add("light-theme");
}

});

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").remove();

},500);

},1500);

});
const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0px)";

}

});

});

document
.querySelectorAll(".card")
.forEach(card=>{

observer.observe(card);

});
const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const updateCounter=()=>{

const target=
+counter.getAttribute("data-target");

const c=
+counter.innerText;

const increment=
target/100;

if(c<target){

counter.innerText=
`${Math.ceil(c+increment)}`;

setTimeout(updateCounter,20);

}else{

counter.innerText=target;

}

};

updateCounter();

});

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e) {

    e.preventDefault(); // Page reload rokega

    alert("Message Sent Successfully!");

});

