import { Coche } from "./Coche.js";
let output = document.getElementById("mostrar");
let PEP = (msg) => output.innerHTML += msg + "<br>";


PEP("Coches disponibles: ");

let coche1 = new Coche("Toyota", "Corola", "2023", "Mike Tyson", "5", "gasolina");
let coche2 = new Coche("Dodge", "3700 GT", "1971", "Carrero Blanco", "4", "gasolina");
let coche3 = new Coche("Dacia", "Duster", "2007", "Eduardo García", "5", "gasolina");

coche1.mostrarInfo();
coche2.mostrarInfo();
coche3.mostrarInfo();



