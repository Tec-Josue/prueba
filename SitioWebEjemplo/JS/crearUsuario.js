const formulario = document.getElementById('miFormulario');
const urlAppScript = "https://script.google.com/macros/s/AKfycbwYuL92PB7dC3nDuKTbAV9YzIHY3xpD5dLFSHGUN7vhQKIdPwgzTfFHVxfuovRd3NM0Lg/exec"; // siempre termina en exec
const contenedorAlerta = document.getElementById('contenedorAlerta');

const mostrarAlerta = (mensaje, tipo) => {
    const wrapper = document.createElement('div');
    
    // Añadimos clases para centrar el bloque y limitar su ancho
    // d-flex justify-content-center: centra el contenido horizontalmente
    wrapper.className = "d-flex justify-content-center mb-3";

    wrapper.innerHTML = [
        // w-auto: el ancho se ajusta al contenido (o usa w-50 para que ocupe la mitad)
        // text-center: centra el texto por dentro
        // px-5: añade espacio a los lados para que no se vea tan apretada
        `<div class="alert alert-${tipo} alert-dismissible fade show text-center w-auto px-5" role="alert" style="min-width: 300px;">`,
        `   <div>${mensaje}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('');

    contenedorAlerta.append(wrapper);

    setTimeout(() => {
        const alertElement = wrapper.querySelector('.alert');
        if (alertElement) {
            const alert = bootstrap.Alert.getOrCreateInstance(alertElement);
            alert.close();
            // Eliminamos el wrapper después de que la animación de cierre termine
            setTimeout(() => wrapper.remove(), 500);
        }
    }, 1500); // Aumentado a 1.5s para que sea legible
};

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Obtener el botón de envío y bloquearlo
    const btnSubmit = formulario.querySelector('button[type="submit"]');
    if (btnSubmit.disabled) return; // Si ya se está procesando, no hace nada

    btnSubmit.disabled = true;
    const textoOriginal = btnSubmit.innerHTML;
    btnSubmit.innerHTML = "Guardando...";

    const formData = new FormData(formulario);
    const datos = {
        nombre: formData.get('nombre'),
        apellido: formData.get('apellido'),
        genero: formData.get('genero'),
        correo: formData.get('correo'),
        fechaNac: formData.get('fechaNac'),
        telefono: formData.get('telefono'),
    };

    try {
        await fetch(urlAppScript, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        mostrarAlerta("¡Guardado exitosamente!", "success");
        formulario.reset();

    } catch (error) {
        mostrarAlerta("Ocurrió un error", "danger");
        console.error("Error", error);
    } finally {
        // 2. IMPORTANTE: Rehabilitar después de un pequeño retraso
        setTimeout(() => {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = textoOriginal;
        }, 2000); 
    }
});

//Validacion para telefono. Permite solamente 8 digitos

document.querySelector('form').addEventListener('submit', function (e) {
    const telefono = document.getElementById('telefonoInput');
    if (telefono.value.length !== 8) {
        e.preventDefault(); // Detiene el envío
        alert("El número de teléfono debe tener exactamente 8 dígitos.");
        telefono.focus();
    }
});