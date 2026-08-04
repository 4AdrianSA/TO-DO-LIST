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

check.addEventListener("change", () => {
  const todas = lista.querySelectorAll("li input[type='checkbox'] ");
  const marcadas =[...todas].filter((checkbox) => checkbox.checked).length;
  alert ("marcadas: " + marcadas + " de " + todas.length);
})


    btnEliminar.addEventListener("click", () => {
    lista.removeChild(list);
});
    });

    entrada.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        agregar();
    }
});





























