import { Coche } from "./Coche.js";
let output = document.getElementById("mostrar");
let PEP = (msg) => output.innerHTML += msg + "<br>";
let responder = document.getElementById("responder");

PEP("Coches disponibles: ");

let coche1 = new Coche("Toyota", "Corola", "2023", "Mike Tyson", "5", "gasolina");
let coche2 = new Coche("Dodge", "3700 GT", "1971", "Carrero Blanco", "4", "gasolina");
let coche3 = new Coche("Dacia", "Duster", "2007", "Eduardo García", "5", "gasolina");

coche1.mostrarInfo();
coche2.mostrarInfo();
coche3.mostrarInfo();

responder.addEventListener("click", function(){
    let seleccionado = document.querySelector('input[name="plan"]:checked').value;

    if (seleccionado == "coche3") {
        alert("Enhorabuena has superado todas las pruebas y has escapado.");
    } else if(seleccionado == "coche1"){
        alert("Mala idea, Tyson no te va a dejar que le robes el coche.");
    }else if(seleccionado == "coche2"){
        alert("Mala idea, Aunque es una forma de llegar rápido al cielo.");
    }
});

