window.onload = function(){
    let respAdiv = document.getElementById("respAdiv");
    let pistas = new Map([
        ["pista1", "No es un platano"],
        ["pista2", "Se trata de una metal"],
        ["pista3", "La palabra se parece a ´pirata´"]
    ]);
    let pistasDadas = new Set();

    // Con esto se combierte el Map en un Array
    let ayudas = Array.from(pistas.keys());

    // Se utiliza el spread para crear una copia 
    let copiayudas = [...ayudas];

    // Utilizar metodo map()
    let nivel = copiayudas.map(ayuda => ayuda.toUpperCase());

    // Utilizar metodo filter()
    let ayudasValidas = nivel.filter(ayuda => ayuda.includes("PISTA"));

    // Utilizar metodo find()
    let primeraAyuda = ayudasValidas.find(ayuda => ayuda === "PISTA1");

        respAdiv.addEventListener("click", function(){
            // if(nom != undefined){
                
                let adivinanza = document.getElementById("adivinanza").value.toLowerCase();
            
                // let biciCreada = bicicleta;
                // biciCreada.insertarDatos(nom, cuerpo, ruedas, manillar, frenos);

                // mostrarObjeto(biciCreada);

                if(adivinanza == "pirita"){
                    alert("Correcto la palabra era: " + adivinanza);
                    window.location.href = "pag3.html";

                }else if(adivinanza == "platano"){
                    alert("Buen intento pero busco algo más original. Te doy una pista, (La palabra se parece a pirata)");

                }else{
                    alert("Incorecto prueba de nuevo.");
                    // alert(`Buen intento ${nom}, pero así no vas a llegar muy lejos (literalmente)`);
                }
            // }else{
            // alert("Primero introduzca el nombre porfavor");
            // }
        });
    }