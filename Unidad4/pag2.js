window.onload = function(){
    let respAdiv = document.getElementById("respAdiv");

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