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

    // Utilizar desestructuracion
    let [primera, segunda, tercera] = Array.from(pistas.values());
    let i = 0;

        respAdiv.addEventListener("click", function(){
            // if(nom != undefined){
                
                let adivinanza = document.getElementById("adivinanza").value.toLowerCase();
                
            
                // let biciCreada = bicicleta;
                // biciCreada.insertarDatos(nom, cuerpo, ruedas, manillar, frenos);

                // mostrarObjeto(biciCreada);
                
                if (adivinanza != "pirita") {
                    switch (i) {
                    case 0:
                        pistasDadas.add(pistas.get(ayudas[i]));
                        alert(primera);
                        i++;
                        break;

                    case 1:
                        pistasDadas.add(pistas.get(ayudas[i]));
                        alert(segunda);
                        i++;
                        break;

                    case 2:
                        pistasDadas.add(pistas.get(ayudas[i]));
                        alert(tercera);
                        i++;
                        break;
                
                    default:
                        alert("Palabra icorrecta.")
                        break;
                }
                }

                if(adivinanza == "pirita"){
                    alert("Correcto la palabra era: " + adivinanza);
                    window.location.href = "pag3.html";
                }
        });
    }