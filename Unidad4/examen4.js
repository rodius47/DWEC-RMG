
window.onload = function () {

    let sala1 = false;

    let bicicleta = {
        codigo: 1,
        admin: false,

        componentes: {
            cuerpo: true,
            ruedas: 2,
            manillar: true,
            frenos: true,
        },

        insertarDatos(nombre, cuerpos, ruedas, manillar, frenos) {
            this.codigo = nombre;
            this.componentes.cuerpo = cuerpos;
            this.componentes.ruedas = ruedas;
            this.componentes.manillar = manillar;
            this.componentes.frenos = frenos;
        }
    };

    // Conseguimos el elemento output
    let output = document.getElementById("output");

    function mostrarObjeto(objeto) {

        output.innerHTML = "";

        for (let key in objeto) {

            if (typeof objeto[key] == "object" && objeto[key] !== null) {

                output.innerHTML += "Objeto anidado <br>";

                for (let subKey in objeto[key]) {

                    output.innerHTML +=
                        `${subKey}: ${objeto[key][subKey]} <br>`;

                }

            } else {

                output.innerHTML += `${key}: ${objeto[key]} <br>`;

            }
        }

        output.innerHTML += "<br>";
    }

    // Crear variable para nombre
    let nom = undefined;

    // Conseguir el nombre del usuario
    let getNombre = document.getElementById("getNombre");

    getNombre.addEventListener("click", function () {

        let nombre = document.getElementById("nombre").value.trim();

        if (nombre === "") {
            alert("Por favor, introduce tu nombre.");
            return;
        }

        nom = nombre;

        if (nombre.toLowerCase() == "rodius47") {

            alert("Tú no necesitas comprobación");
            window.location.href = "pag2.html";
            return;

        }

        document.getElementById("hola").innerHTML =
            `Hola ${nombre}, sea bienvenido a la primera prueba.`;

        alert(`Hola ${nombre}, esta es la primera sala y para pasar debes saber cómo montar una bici.`);

    });

    // Mostrar el objeto inicial
    mostrarObjeto(bicicleta);

    // Comprobar la respuesta
    let encuesta = document.getElementById("encuesta");

    encuesta.addEventListener("click", function () {

        if (nom === undefined) {

            alert("Primero introduzca el nombre por favor");
            return;

        }

        let cuerpo, ruedas, manillar, frenos;

        // Control de excepciones
        try {

            let respuestaCuerpo =
                document.querySelector("input[name='cuerpo']:checked");

            let respuestaRuedas =
                document.querySelector("input[name='rueda']:checked");

            let respuestaManillar =
                document.querySelector("input[name='manillar']:checked");

            let respuestaFrenos =
                document.querySelector("input[name='frenos']:checked");

            if (!respuestaCuerpo || !respuestaRuedas ||
                !respuestaManillar || !respuestaFrenos) {

                throw new Error("Debes responder todas las preguntas.");

            }

            cuerpo = respuestaCuerpo.value;
            ruedas = respuestaRuedas.value;
            manillar = respuestaManillar.value;
            frenos = respuestaFrenos.value;

        } catch (error) {

            alert(error.message);
            return;

        }

        // Clonamos el objeto sin su función
        const { insertarDatos, ...datosBicicleta } = bicicleta;

        let biciCreada = structuredClone(datosBicicleta);

        // Recuperamos el método
        biciCreada.insertarDatos = insertarDatos;

        // Introducimos los datos en la copia
        biciCreada.insertarDatos(
            nom,
            cuerpo,
            ruedas,
            manillar,
            frenos
        );

        // Mostramos el objeto creado
        mostrarObjeto(biciCreada);

        // Comprobamos las respuestas
        if (
            cuerpo === "true" &&
            ruedas === "2" &&
            manillar === "true" &&
            frenos === "true"
        ) {

            sala1 = true;

            alert(`¡Correcto ${nom}! Has construido la bicicleta.`);

            window.location.href = "pag2.html";

        } else {

            alert(`Buen intento ${nom}, pero así no vas a llegar muy lejos (literalmente).`);

        }

    });

};
