// --- 1. SELECCIÓN DE ELEMENTOS DEL DOM ---
// Seleccionamos el div donde se muestran los números (tu pantalla de calculadora)
var display = document.querySelector('.div_visualizar');

// Seleccionamos todos los botones que tienen la clase 'btn_seccion'
var botones = document.querySelectorAll('.btn_seccion');

// Variables globales para controlar el estado de la calculadora
var operacionActual = ''; // Almacena lo que el usuario va escribiendo (ej: "10+5")

// --- 2. LÓGICA DE BOTONES ---
// Recorremos todos los botones encontrados con un bucle for (estilo ES5)
for (var i = 0; i < botones.length; i++) {
    botones[i].addEventListener('click', function() {
        // Obtenemos el texto dentro del botón pulsado
        var botonPresionado = this.innerText || this.textContent;

        // Caso A: El botón es para borrar todo (C)
        if (this.classList.contains('btn-reiniciar')) {
            operacionActual = '';
            actualizarDisplay('0');
            return;
        }

        // Caso B: El botón es para borrar el último caracter (Imagen/Delete)
        if (this.classList.contains('btn-eliminar')) {
            operacionActual = operacionActual.slice(0, -1);
            actualizarDisplay(operacionActual || '0');
            return;
        }

        // Caso C: El botón es el de igual (=)
        if (this.classList.contains('btn-igual')) {
            calcularResultado();
            return;
        }

        // Caso D: Es un número o un operador común
        // Evitamos que se empiecen operaciones con símbolos inválidos
        if (operacionActual === '' && isNaN(botonPresionado) && botonPresionado !== '-') return;
        
        operacionActual += botonPresionado;
        actualizarDisplay(operacionActual);
    });
}

// --- 3. FUNCIONES DE CÁLCULO ---

// Función para refrescar lo que el usuario ve en la pantalla
function actualizarDisplay(valor) {
    display.innerText = valor;
}

// Función que procesa la operación matemática
function calcularResultado() {
    try {
        // eval() toma un string y lo ejecuta como código matemático (ej: "2+2" -> 4)
        var resultado = eval(operacionActual);
        
        // Formamos el texto de la operación completa para el historial
        var registro = operacionActual + " = " + resultado;
        
        // Guardamos en LocalStorage
        guardarEnHistorial(registro);
        
        // Mostramos el resultado en pantalla y lo preparamos para seguir operando
        operacionActual = resultado.toString();
        actualizarDisplay(operacionActual);
        
    } catch (error) {
        // Si la operación es inválida (ej: "5++5"), muestra Error
        actualizarDisplay('Error');
        operacionActual = '';
    }
}

// --- 4. GESTIÓN DE LOCALSTORAGE (HISTORIAL) ---

// Función para guardar datos permanentemente en el navegador
function guardarEnHistorial(nuevaOperacion) {
    // 1. Obtenemos el historial actual de LocalStorage (o un array vacío si no hay nada)
    // Usamos JSON.parse porque LocalStorage solo guarda texto, no objetos/arrays
    var historial = JSON.parse(localStorage.getItem('mi_historial')) || [];
    
    // 2. Agregamos la nueva operación al array
    historial.push(nuevaOperacion);
    
    // 3. Volvemos a guardar el array actualizado convirtiéndolo en texto (JSON.stringify)
    localStorage.setItem('mi_historial', JSON.stringify(historial));
    
    console.log("Historial actualizado:", historial);
}

// Función para borrar el historial cuando el usuario lo decida
function borrarHistorialCompleto() {
    localStorage.removeItem('mi_historial');
    alert("Historial eliminado correctamente");
}




// --- ELEMENTOS NUEVOS PARA EL MENÚ ---
var btnAbrirHistorial = document.getElementById('btn-historial');
var btnCerrarHistorial = document.getElementById('cerrar-historial');
var menuHistorial = document.getElementById('menu-historial');
var listaUl = document.getElementById('lista_historial');
var btnLimpiar = document.getElementById('btn_limpiar_historial');

// Abrir el menú
btnAbrirHistorial.addEventListener('click', function() {
    menuHistorial.style.display = 'flex';
    renderizarHistorial();
});

// Cerrar el menú
btnCerrarHistorial.addEventListener('click', function() {
    menuHistorial.style.display = 'none';
});

// --- FUNCIONALIDAD DE STORAGE (ES5) ---

function guardarEnStorage(operacion) {
    // Obtenemos los datos actuales o un array vacío
    var historial = JSON.parse(localStorage.getItem('logs_calculadora')) || [];
    // Insertamos al principio
    historial.unshift(operacion);
    // Guardamos convertido en texto
    localStorage.setItem('logs_calculadora', JSON.stringify(historial));
}

function renderizarHistorial() {
    var historial = JSON.parse(localStorage.getItem('logs_calculadora')) || [];
    listaUl.innerHTML = '';
    
    // Recorremos el historial para crear los elementos de la lista
    for (var i = 0; i < historial.length; i++) {
        var li = document.createElement('li');
        li.innerText = historial[i];
        listaUl.appendChild(li);
    }
}

// Botón para vaciar el localStorage
btnLimpiar.addEventListener('click', function() {
    localStorage.removeItem('logs_calculadora');
    renderizarHistorial();
});

// --- INTEGRACIÓN CON TU FUNCIÓN DE CALCULAR ---
// Asegúrate de llamar a guardarEnStorage() dentro de tu función del botón "="
function ejecutarCalculo() {
    try {
        var calculo = eval(operacionActual);
        var registro = operacionActual + " = " + calculo;
        
        guardarEnStorage(registro); // <--- Aquí se guarda
        
        operacionActual = calculo.toString();
        display.innerText = operacionActual;
    } catch(e) {
        display.innerText = "Error";
    }
}