let output = document.getElementById("mostrar");
let PEP = (msg) => output.innerHTML += msg + "<br>";
import { Vehiculo } from "./Vehiculo.js";
export class Coche extends Vehiculo {
    constructor(marca, modelo, año, dueño, puertas, combustible) {
        super(marca, modelo, año, dueño);
        this.puertas = puertas;
        this.combustible = combustible;
    }

    calcularAntiguedad(){
        let CAño = new Date().getFullYear();
        let Ant = CAño - this.año;
        PEP(`Antiguedad: ${Ant}`);
    }

    mostrarInfo(){
        PEP(`Marca: ${this.marca} Modelo: ${this.modelo} Año: ${this.año} Dueño: ${this.dueño} Puertas: ${this.puertas} Tipo de Combustible: ${this.combustible}`);
    }
}