let output = document.getElementById("mostrar");
let PEP = (msg) => output.innerHTML += msg + "<br>";
export class Vehiculo{
    // Propiedad estatica
    static totalVehiculos = 0;
    #dueño = "";

    // Constructor normal para vehiculos
    constructor(marca, modelo, año, dueño){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
        this.#dueño = dueño;
        Vehiculo.totalVehiculos++;
    }
    
    get dueño(){
        // alert("get"+this.#dueño);
        return this.#dueño;
    }

    set dueño(d){
        this.#dueño = d;
        //  alert(this.#dueño);
    }
     
    calcularAntiguedad(){
        let CAño = new Date().getFullYear();
        let Ant = CAño - this.año;
        PEP(`Antiguedad: ${Ant}`);
    }

    static mostrarTotalVehiculos(){
        PEP(`Hay ${this.totalVehiculos} Vehiculos en total.`);

    }
}