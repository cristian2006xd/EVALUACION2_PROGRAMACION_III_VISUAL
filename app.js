const API_URL = 'http://localhost:8080/api/eventos';

async function cargarEventos() {
    const res = await fetch(API_URL);
    const eventos = await res.json();
    const lista = document.getElementById('listaEventos');
    lista.innerHTML = '';
    eventos.forEach(e => {
        lista.innerHTML += `<tr>
            <td>${e.nombre}</td><td>${e.tipo}</td><td>${e.fecha}</td>
            <td>${e.ponente.nombre}</td>
            <td><button onclick="eliminarEvento(${e.id})">Eliminar</button></td>
        </tr>`;
    });
}

async function registrarEvento() {
    const nuevoEvento = {
        nombre: document.getElementById('nombre').value,
        tipo: document.getElementById('tipo').value,
        fecha: document.getElementById('fecha').value,
        capacidad: parseInt(document.getElementById('capacidad').value),
        ponente: { id: parseInt(document.getElementById('ponenteId').value) }
    };
    await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(nuevoEvento)
    });
    cargarEventos();
}

async function eliminarEvento(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    cargarEventos();
}

cargarEventos();