// 1. Busca la cajita de texto (id="entrada") y la guarda en la variable "entrada"
const entrada = document.getElementById("entrada");

// 2. Busca el boton (id="btn-agregar") y lo guarda en la variable "btnAgregar"
const btnAgregar = document.getElementById("btn-agregar");

// 3. Busca la lista (id="lista") y la guarda en la variable "lista"
const lista = document.getElementById("lista");



btnAgregar.addEventListener("click" , () => {


    const list   =  document.createElement("li");
    list.textContent = entrada.value;
    const check = document.createElement("input");
    
    const btnEliminar = document.createElement("button");
    
    check.type = "checkbox";
    btnEliminar.textContent = "Eliminar";
    list.appendChild(check);
    list.appendChild(btnEliminar);
    lista.appendChild(list);
    //falicidades, has completado todas las tareas! :)chec

// check.addEventListener("change", () => {
//   const todas = lista.querySelectorAll("li input[type='checkbox'] ");
//   const marcadas =[...todas].filter((checkbox) => checkbox.checked).length;
//   alert ("marcadas: " + marcadas + " de " + todas.length);
// })

check.addEventListener("change", () => {
    // 1. Buscamos todas las casillas
    const todas = lista.querySelectorAll("li input[type='checkbox']");
    
    // 2. Creamos un contador que empieza en 0
    let marcadas = 0;

    // 3. Recorremos las casillas una por una con un ciclo for
    for (let i = 0; i < todas.length; i++) {
        // Si la casilla actual tiene palomita...
        if (todas[i].checked === true) {
            marcadas = marcadas + 1; // Sumamos 1 al contador
            console.log(i);
        }
        if (marcadas === todas.length && todas.length > 0) {
            document.getElementById("mensaje").style.display = "block";
        } else {
            document.getElementById("mensaje").style.display = "none";
        }
    }

    // 4. Imprimimos el resultado en la consola
    console.log("Marcadas: " + marcadas + " de " + todas.length);
    
});

    btnEliminar.addEventListener("click", () => {
    lista.removeChild(list);
});
    });

    entrada.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        agregar();
    }
});





























