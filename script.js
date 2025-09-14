// ================= Tema 1 =================
// Ejercicio 1: Selección por ID
document.getElementById('ej1').style.backgroundColor = 'blue';

// Ejercicio 2: Ocultar por clase
const ocultar = document.getElementsByClassName('ocultar');
for (let i = 0; i < ocultar.length; i++) ocultar[i].style.display = 'none';

// Ejercicio 3: querySelector
document.querySelector('#parrafo').style.border = '2px solid red';

// Ejercicio 4: contar <li> (todos los li que encuentra en el proyecto)
console.log("Cantidad de li:", document.getElementsByTagName('li').length);

// Ejercicio 5: querySelectorAll
document.querySelectorAll('.btn').forEach(b => b.disabled = true);


// ================= Tema 2 =================
// Ejercicio 1: Cambiar texto
document.getElementById('titulo').textContent = "Texto diferente, con textContent";

// Ejercicio 2: innerHTML
document.getElementById('contenedor').innerHTML = "<p><strong>Contenido dinámico, agregado con innerHTML</strong></p>";

// Ejercicio 3: reemplazar lista
document.getElementById('lista2').innerHTML = "<li>Manzana, nueva</li><li>Pera, nueva</li>";

// Ejercicio 4: limpiar y nuevo texto
const caja = document.getElementById('caja');
caja.innerHTML = "";
caja.textContent = "Nuevo contenido";

// Ejercicio 5: input -> párrafo
const inputNombre = document.getElementById('inputNombre');
document.getElementById('resultado').textContent = "El nombre es: " + inputNombre.value;


// ================= Tema 3 =================
// Ejercicio 1: setAttribute
const elemento = document.querySelector('.info');
elemento.setAttribute('data-info', 'Información extra: Agregar data-info a un atributo por clase');
console.log(elemento.getAttribute('data-info')); // Verificamos en consola

// Ejercicio 2: cambiar estilo del botón
const btnEstilo = document.getElementById('btnEstilo');
btnEstilo.style.color = "black";
btnEstilo.style.backgroundColor = "pink";
btnEstilo.style.fontSize = "20px";

// Ejercicio 3: remover clase
document.querySelectorAll('.activo').forEach(e => e.classList.remove('activo'));

// Ejercicio 4: verificar atributo y modificarlo
const img = document.getElementById('foto');
if (img.hasAttribute('alt')) img.setAttribute('alt', 'Imagen que muestra un collage de fotos de la cultura China');

// Ejercicio 5: clase condicional
const mensaje = document.getElementById('mensaje');
const condicion = true; //Cambiar a false para probar

  if (condicion) {
    mensaje.classList.add('importante');
  }

// ================= Tema 4 =================
// Ejercicio 1: crear párrafo
const p = document.createElement('p');
p.textContent = "Párrafo creado dinámicamente, para ser agregado a un div";
document.getElementById('contenedor4').appendChild(p);


// Ejercicio 2: lista dinámica
const ul = document.createElement('ul'); 
  for (let i = 1; i <= 3; i++) {
    const li = document.createElement('li'); 
    li.textContent = "Item " + i; 
    ul.appendChild(li); 
  }
document.body.appendChild(ul); 

// Ejercicio 3: Boton dinámico con posterior evento
const boton = document.createElement('button');
boton.textContent = "Soy un botón dinámico";
document.body.appendChild(boton);

// Ejercicio 4: clonar un elemento existente
const original = document.getElementById('original'); 
const copia = original.cloneNode(true);
copia.textContent = "Soy una copia";
document.body.appendChild(copia);

// Ejercicio 5: Crear un elemento con atributos y estilos iniciales
const boton2 = document.createElement('button');
boton2.textContent = "Haz clic aquí";
boton2.setAttribute('id', 'miBoton');
boton2.setAttribute('title', 'Este es un botón dinámico');
boton2.style.backgroundColor = "green";
boton2.style.color = "white";
boton2.style.padding = "10px 20px";
boton2.style.borderRadius = "8px";
boton2.style.cursor = "pointer";

tema4.appendChild(boton2);

// ================= Tema 5 =================
// Ejercicio 1: eliminar por ID
document.getElementById('borrar').remove();

// Ejercicio 2: reemplazar
const nuevo = document.createElement('span');
nuevo.textContent = 'Receta de postre actualizada';
document.getElementById('viejo').replaceWith(nuevo);

// Ejercicio 3: eliminar hijos
const ul5 = document.getElementById('lista5');
while (ul5.firstChild) ul5.removeChild(ul5.firstChild);

// Ejercicio 4: clonar y eliminar
const clonar = document.getElementById('clonar').cloneNode(true);
clonar.textContent = "Clonado y luego eliminado";
document.getElementById('tema5').appendChild(clonar);

clonar.remove();

// Ejercicio 5: eliminar por clase
document.querySelectorAll('.eliminar').forEach(e => e.remove());


// ================= Tema 6 =================
// Ejercicio 1: evento click
const btnEvento = document.getElementById('btnEvento');
btnEvento.addEventListener('click', () => {
btnEvento.textContent = "¡Clicado!";
});

// Ejercicio 2: input
document.getElementById('inpEvento').addEventListener('input', e => {
    console.log("Valor input:", e.target.value);
});

// Ejercicio 3: mouseover
const divHover = document.getElementById('divHover');
divHover.addEventListener('mouseover', () => divHover.style.background = "yellow");
divHover.addEventListener('mouseout', () => divHover.style.background = "");

// Ejercicio 4: prevenir submit
const form = document.getElementById('formulario');
const campo = document.getElementById('campo');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que se envíe
    if (campo.value.trim() === "") {
        alert("El campo no puede estar vacío");
    } else {
        alert("Formulario válido: " + campo.value);
    }
});
// Ejercicio 5: delegación de eventos
const listaDinamica = document.getElementById('listaDinamica');
document.getElementById('agregarItem').addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = "Item dinámico";
    listaDinamica.appendChild(li);
});
listaDinamica.addEventListener('click', e => {
    if (e.target.tagName === 'LI') e.target.remove();
});
