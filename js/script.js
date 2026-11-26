console.log(document)
 
let button = document.querySelector(".bouton")
button.style.background= "red";

console.log(button);

const h1 = document.querySelector("h1")
const em = document.querySelector("em");
h1.style.color= "orange";
em.style.color= "orange";



console.log(h1);
console.log(em);


const pratique = document.getElementById("info");

pratique.style.fontSize= "20px";

console.log(pratique);

const button2 = document.querySelector(".principal")

button2.addEventListener("click", () => {
    console.log("test");
    pratique.style.color="red"

});

const button3 = document.querySelector(".interrupteur");
const platine = document.querySelector(".platine");

button3.addEventListener("click", () => {
    platine.style.background="red";
    console.log("red");


});


const scene = document.getElementById("scene");
const interrupteur = document.getElementById("interrupteur");
const texte = document.getElementById("libelle-scenne");

interrupteur.addEventListener("click",() => {
    console.log("clické");

   scene.classList.add("allumee")

});











