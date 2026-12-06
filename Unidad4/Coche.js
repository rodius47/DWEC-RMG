export class Coche extends Vehiculo {
    constructor(marca, modelo, año, puertas, combustible) {
        super(marca, modelo, año);
        this.puertas = puertas;
        this.combustible = combustible;
    }

    calcularAntiguedad(){
        let CAño = new Date().getFullYear();
        let Ant = CAño - this.año;
        alert(`Antiguedad: ${Ant}`);
    }
}