export class Vehiculo{
    // Propiedad estatica
    static totalVehiculos = 0;
    #dueño = "";

    // Constructor normal para vehiculos
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
        Vehiculo.totalVehiculos++;
    }
    
    get dueño(){
        // alert("get"+this.#dueño);
        return this.#dueño + "Km";
    }

    set dueño(d){
        this.#dueño = d;
        //  alert(this.#dueño);
    }
     
    calcularAntiguedad(){
        let CAño = new Date().getFullYear();
        let Ant = CAño - this.año;
        alert(`Antiguedad: ${Ant}`);



    }

    static mostrarTotalVehiculos(){
        alert(`Hay ${this.totalVehiculos} Vehiculos en total.`);

    }
}