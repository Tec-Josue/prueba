// JS/usuarios.js
async function iniciarUsuarios() {
    const cuerpoTabla = document.getElementById('tabla-cuerpo');
    
    // Si NO hay tabla en esta página, detenemos la ejecución aquí
    if (!cuerpoTabla) {
        console.log("No hay tabla en esta página, saltando lógica de datos.");
        return; 
    }

    // ... aquí iría el resto de tu lógica si tuvieras una tabla en usuarios
}

document.addEventListener('DOMContentLoaded', iniciarUsuarios);