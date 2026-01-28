// main.js - VERSIÓN CORREGIDA
console.log("Main.js cargando...");

let datosGlobales = [];
let idAEliminar = null;

// ========== FUNCIÓN cargarApp ==========
async function cargarApp() {
    console.log("cargarApp() ejecutándose...");
    
    const cuerpo = document.getElementById('tabla-cuerpo');
    if (!cuerpo) {
        console.error("❌ #tabla-cuerpo no encontrado");
        return;
    }

    try {
        const card = document.querySelector('.card');
        if (card) card.style.display = 'none';

        // Mostrar spinner
        const spinnerDiv = document.createElement('div');
        spinnerDiv.id = 'loading-spinner';
        spinnerDiv.style.cssText = 'text-align: center; padding: 60px 20px; margin: 20px 0;';
        spinnerDiv.innerHTML = `
            <div class="spinner-border text-primary mb-3" role="status" style="width: 3rem; height: 3rem;"></div>
            <p class="fw-bold text-dark mb-0" style="font-size: 1.2rem;">Cargando la información...</p>
        `;
        
        if (card && card.parentNode) {
            card.parentNode.insertBefore(spinnerDiv, card.nextSibling);
        }

        // Obtener datos
        datosGlobales = await obtenerDatos();
        console.log("✅ Datos obtenidos:", datosGlobales);

        // Remover spinner
        const spinner = document.getElementById('loading-spinner');
        if (spinner) spinner.remove();

        // Restaurar tabla
        if (card) card.style.display = 'block';

        renderizar(datosGlobales);

    } catch (error) {
        console.error("Error en cargarApp:", error);
        
        const card = document.querySelector('.card');
        if (card) card.style.display = 'none';
        
        const spinner = document.getElementById('loading-spinner');
        if (spinner) spinner.remove();

        const mensajeError = document.createElement('div');
        mensajeError.id = 'error-conexion';
        mensajeError.style.cssText = 'text-align: center; padding: 60px 20px; margin: 20px 0;';
        mensajeError.innerHTML = `
            <div class="mb-3">
                <i class="bi bi-wifi-off display-1 text-primary"></i>
                <p class="fw-bold text-dark mb-0" style="font-size: 1.2rem;">No hay conexión a internet</p>
            </div>
            <button class="btn btn-primary d-inline-flex align-items-center" onclick="cargarApp()">
                <i class="bi bi-arrow-clockwise me-2"></i> Reintentar
            </button>
        `;
        
        document.body.appendChild(mensajeError);
    }
}

// ========== FUNCIÓN renderizar ==========
function renderizar(datos) {
    const cabecera = document.getElementById('tabla-cabecera');
    const cuerpo = document.getElementById('tabla-cuerpo');

    if (!datos || datos.length === 0) {
        cuerpo.innerHTML = `<tr><td colspan="4" class="text-center">No hay registros</td></tr>`;
        return;
    }

    // Procesar datos
    let datosProcesados = [];
    
    if (Array.isArray(datos)) {
        if (datos.length > 0 && typeof datos[0] === 'object' && !Array.isArray(datos[0])) {
            datosProcesados = datos.map(obj => [
                obj.Id || obj.id || '',
                obj.Nombre || obj["Nombre(s)"] || obj.nombre || '',
                obj.Apellido || obj["Apellido(s)"] || obj.apellido || ''
            ]);
        } else {
            datosProcesados = datos;
        }
    }
    
    if (datosProcesados.length === 0) {
        cuerpo.innerHTML = `<tr><td colspan="4" class="text-center">Formato de datos no reconocido</td></tr>`;
        return;
    }

    // Renderizar
    const encabezado = ["Id", "Nombre", "Apellido", "Acciones"];
    cabecera.innerHTML = `<tr>${encabezado.map(h => `<th class="py-3">${h}</th>`).join('')}</tr>`;

    const startIndex = (datosProcesados[0][0] === "Id" || datosProcesados[0][0] === "id") ? 1 : 0;
    
    cuerpo.innerHTML = datosProcesados.slice(startIndex).map(fila => {
        if (!fila || fila.length < 3) return "";
        
        const id = fila[0] || '';
        const nombre = fila[1] || '';
        const apellido = fila[2] || '';

        return `<tr>
            <td>${id}</td>
            <td>${nombre}</td>
            <td>${apellido}</td>
            <td>
                <button onclick="window.location.href='editarUsuario.html?id=${id}'" class="btn btn-sm btn-warning me-1">
                    <i class="bi bi-pencil-square"></i> Editar
                </button>
                <button onclick="abrirModalEliminar('${id}', '${nombre}', '${apellido}')" class="btn btn-sm btn-danger">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            </td>
        </tr>`;
    }).join("");
}

// ========== FUNCIÓN configurarBuscador ==========
function configurarBuscador() {
    const buscador = document.getElementById('buscador');
    if (!buscador) {
        console.error("❌ Elemento #buscador no encontrado");
        return;
    }
    
    buscador.addEventListener('input', (e) => {
        const termino = e.target.value.toLowerCase();
        const resultadosFiltrados = datosGlobales.filter((fila, index) => {
            if (index === 0) return true;
            return fila.some(celda => {
                const texto = String(celda || '').toLowerCase();
                return texto.includes(termino);
            });
        });
        
        renderizar(resultadosFiltrados);
    });
    
    console.log("✅ Buscador configurado");
}

// ========== FUNCIÓN mostrarAlerta ==========
function mostrarAlerta(mensaje, tipo) {
    const contenedor = document.getElementById('contenedorAlerta');
    if (!contenedor) return;
    
    const wrapper = document.createElement('div');
    wrapper.className = "d-flex justify-content-center mb-3";
    wrapper.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show text-center w-auto px-5" role="alert" style="min-width: 300px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <div>${mensaje}</div>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    
    contenedor.append(wrapper);
    
    setTimeout(() => {
        const alertElement = wrapper.querySelector('.alert');
        if (alertElement) {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(alertElement);
            bsAlert.close();
            setTimeout(() => wrapper.remove(), 500);
        }
    }, 2500);
}

// ========== FUNCIÓN abrirModalEliminar ==========
window.abrirModalEliminar = function(id, nombre, apellido) {
    idAEliminar = id;
    const lblNombre = document.getElementById('nombreAEliminar');
    if (lblNombre) lblNombre.textContent = `${nombre} ${apellido}`;
    
    const modalElement = document.getElementById('modalConfirmarEliminar');
    if (modalElement) {
        const instanciaModal = bootstrap.Modal.getOrCreateInstance(modalElement);
        instanciaModal.show();
    }
};

// ========== EXPORTAR FUNCIONES ==========
window.cargarApp = cargarApp;
window.renderizar = renderizar;
window.mostrarAlerta = mostrarAlerta;

console.log("✅ Funciones disponibles globalmente");

// ========== INICIAR APLICACIÓN ==========
function iniciarApp() {
    console.log("🚀 Iniciando aplicación...");
    
    configurarBuscador();
    
    const btnConfirmar = document.getElementById('btnConfirmarBorrado');
    if (btnConfirmar) {
        btnConfirmar.addEventListener('click', async () => {
            if (!idAEliminar) return;
            
            const originalText = btnConfirmar.innerHTML;
            btnConfirmar.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Eliminando...`;
            btnConfirmar.disabled = true;
            
            try {
                const url = `https://script.google.com/macros/s/AKfycbwYuL92PB7dC3nDuKTbAV9YzIHY3xpD5dLFSHGUN7vhQKIdPwgzTfFHVxfuovRd3NM0Lg/exec?id=${idAEliminar}&action=delete`;
                await fetch(url, { mode: 'no-cors' });
                await cargarApp();
                
                const modal = bootstrap.Modal.getInstance(document.getElementById('modalConfirmarEliminar'));
                if (modal) modal.hide();
                
                mostrarAlerta("¡Registro eliminado correctamente!", "success");
            } catch (error) {
                mostrarAlerta("Hubo un error al intentar eliminar", "danger");
            } finally {
                btnConfirmar.innerHTML = originalText;
                btnConfirmar.disabled = false;
                idAEliminar = null;
            }
        });
    }
    
    cargarApp();
}

// Esperar DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarApp);
} else {
    setTimeout(iniciarApp, 100);
}