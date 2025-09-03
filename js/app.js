//3 - Crea una web con bootstrap y js, que contenga un botón input donde se pueda cargar una tarea y un botón que al ser presionado agregue dicha tarea a una lista, cada elemento ingresado en la lista debe poder ser eliminado con un botón creado para ese fin. 

//funciones

const obtenerTarea =(e)=>{
    e.preventDefault()
    //obtener el input
    const input = document.getElementById('inputTarea').value
    
    //traer a la etiqueta del li para crear nuevos li
    const li = document.createElement('li')
    const botonEliminar = document.createElement('button')
    const i = document.createElement('i')
    li.className = 'list-group-item d-flex'
    li.textContent = input
    botonEliminar.className = "btn btn-danger ms-auto"
    botonEliminar.type = "button"
    botonEliminar.addEventListener("click", () => {
        li.remove()
    });
    i.className = "bi bi-trash3"
    const ul = document.querySelector('.list-group')
    ul.appendChild(li)
    li.appendChild(botonEliminar)
    botonEliminar.appendChild(i)
    formulario.reset()
    
}
const borrarTarea=()=>{
    li.classList.remove()
}

const formulario = document.getElementById('formTarea')
const eliminar = document.querySelector('.btn-danger')
const li = document.querySelector('li')


formulario.addEventListener('submit', obtenerTarea)
eliminar.addEventListener('click', borrarTarea)
