const urlLocal = new URLSearchParams(window.location.search);
const usuarioId = urlLocal.get('id');

document.addEventListener('DOMContentLoaded', async () => {
    if (usuarioId) {
        await cargarDatosUsuario(usuarioId);
    }
});

async function cargarDatosUsuario(id) {
    try {
        const url = `https://script.google.com/macros/s/AKfycbwYuL92PB7dC3nDuKTbAV9YzIHY3xpD5dLFSHGUN7vhQKIdPwgzTfFHVxfuovRd3NM0Lg/exec?id=${id}`;
        const respuesta = await fetch(url);

        // Verificamos si la respuesta es exitosa
        if (!respuesta.ok) {
            throw new Error("Error en la red o URL incorrecta");
        }

        const textoRespuesta = await respuesta.text(); // Leemos como texto primero

        // Verificamos si empieza con HTML para dar un aviso claro
        if (textoRespuesta.startsWith("<!DOCTYPE")) {
            console.error("Recibiste HTML en lugar de JSON. Revisa permisos en Apps Script.");
            return;
        }

        const usuario = JSON.parse(textoRespuesta); // Ahora sí convertimos a JSON

        if (usuario && !usuario.error) {
            // ... tu lógica de asignar a textContent ...
            document.getElementById('lblNombre').textContent = usuario[1];
            document.getElementById('lblApellido').textContent = usuario[2];
            document.getElementById('lblGenero').textContent = usuario[3];
            document.getElementById('lblCorreo').textContent = usuario[4];
            document.getElementById('lblTelefono').textContent = usuario[6];
            const fecha = usuario[5];
            document.getElementById('lblFecha').textContent = formatearFecha(fecha);

            // etc...
        }
    } catch (error) {
        console.error("Error al cargar los datos:", error);
    }
}

// -- Validacion de fecha formato correcto -- //

function formatearFecha(isoString) {
    if (!isoString || isoString === "-") return "-";

    try {
        const fecha = new Date(isoString);

        //verificar si fecha es valida
        if (isNaN(fecha.getTime())) return isoString;

        return fecha.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            timeZone: "UTC"
        });
    } catch (e) {
        return isoString; // si falla devuelve el valor original
    }
}

//FUNCIONALIDAD DE EDI
/*
async function cargarDatosUsuario(id) {
 try {
    const respuesta = await fetch(`https://script.google.com/macros/s/AKfycbwYuL92PB7dC3nDuKTbAV9YzIHY3xpD5dLFSHGUN7vhQKIdPwgzTfFHVxfuovRd3NM0Lg/exec?id=${id}`);
        const datos = await respuesta.json();

        console.log("Datos recibidos", datos);

        //const user = Array.isArray(usuario) ? usuario[0] : usuario;

        if (Array.isArray(datos) && datos.length > 0 && typeof datos[0] === 'string' && datos[0].includes(',')){
            datos = datos[0].split(',');
        }

        else if (typeof datos === 'string') {
            datos = datos[0].split(',');
        }
        console.log("Datos procesados (Array): ", datos);

        //si datos es un array limpio asignamos
        if (Array.isArray(datos)) {
            document.getElementById('txtId').value       = datos[0] || '';
            document.getElementById('txtNombre').value   = datos[1] || '';
            document.getElementById('txtApellido').value = datos[2] || '';

            if (datos[3]) {
                document.getElementById('floatingSelectGrid').value = datos[3];
            }

            document.getElementById('txtCorreo').value   = datos[4] || '';

            if (datos[5]) {
                document.getElementById('txtFecha').value = datos[5].split('T')[0];
            }
            document.getElementById('txtTelefono').value = datos[6] || '';
        }
    } catch (error) {
        console.error("Error al cargar los datos", error);
    }
}
*/