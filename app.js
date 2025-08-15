// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.
let listaDeAmigos= [];
let amigosSorteados= [];
//Se declara una función genérica para simplificar el nombre de cada elemento en el html.
function asignarTextoElemento(elemento, texto){
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

function agregarAmigo() {
    let nombreDeAmigo = document.getElementById('amigo').value.trim();
        
    if (nombreDeAmigo === "") {
        alert('¡El campo no puede quedar vacío! Por favor, ingresa el nombre de un amigo.');
        return;
    } else {
        if (listaDeAmigos.includes(nombreDeAmigo)){
        alert('¡Este amigo ya está en la lista! Por favor, ingresa el nombre de un amigo nuevo.');
        return;
        } else{
            listaDeAmigos.push(nombreDeAmigo);
            asignarTextoElemento('h2',`¡${nombreDeAmigo} ha sido añadido a la lista! Ingrese el siguiente nombre.`)
            actualizarListaDeAmigos();
            limpiarCaja();
        }
    }
}

function limpiarCaja () {
    document.querySelector('#amigo').value = '';
}

function actualizarListaDeAmigos () {
    let lista = document.getElementById('listaAmigos');
    //utilizamos innerHTML para limpiar lista en nuevo juego
    lista.innerHTML ='';
    //creamos un elemento <li> para cada amigo
    listaDeAmigos.forEach((amigo, i) => {
        lista.innerHTML += `<li>${i + 1}. ${amigo}</li>`;
    });
}

//Sorteo de amigos evitando repetir
function sortearAmigo() {
    if (listaDeAmigos.length < 2 && amigosSorteados.length=== 0) {
            alert('¡No hay suficientes amigos para sortear! Por favor, ingresa el nombre de otro amigo.');
            return;
        } 
        // Filtrar lista para excluir los ya sorteados
        let amigosDisponibles = listaDeAmigos.filter(amigo => !amigosSorteados.includes(amigo));
        // Si ya no quedan nombres disponibles
        if (amigosDisponibles.length===0) {
            alert ('¡Todos los amigos han sido sorteados!');
            return;
        }
        // Sorteo de un amigo de la lista disponible
        let indice = Math.floor(Math.random()*amigosDisponibles.length);
        let amigoSecreto = amigosDisponibles[indice]
        // Guardar como sorteado
        amigosSorteados.push(amigoSecreto);
        // Mostrar resultado
        document.getElementById('resultado').innerHTML =`<li>Tu amigo secreto es: <u>${amigoSecreto}</u></li>`;
        // Borrar después de 5 segundos
        setTimeout(() => {
            // Solo borrar si el contenido todavía es el que se mostró
            if (document.getElementById('resultado').innerText.includes(amigoSecreto)) {
                document.getElementById('resultado').innerHTML = '';
            }
        }, 3000);
        document.getElementById('reiniciar').removeAttribute('disabled');
}



// funcion de reinicio de juego
function reiniciarJuego() {
    listaDeAmigos = [];
    amigosSorteados = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').value = '';
    document.getElementById('reiniciar').setAttribute('disabled',true);
    asignarTextoElemento('h2','¡Nuevo Sorteo! Ingrese el nombre de sus amigos.')
}
