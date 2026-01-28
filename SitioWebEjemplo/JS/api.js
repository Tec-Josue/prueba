
// api.js
async function obtenerDatos() {
    const url = "https://script.google.com/macros/s/AKfycbwYuL92PB7dC3nDuKTbAV9YzIHY3xpD5dLFSHGUN7vhQKIdPwgzTfFHVxfuovRd3NM0Lg/exec";
    
    try {
        console.log("Obteniendo datos...");
        
        const respuesta = await fetch(url + '?action=read', {
            method: 'GET',
            redirect: 'follow',
            mode: 'cors'
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const data = await respuesta.json();
        console.log("Datos crudos recibidos:", data);
        
        // Procesar datos según el formato
        if (Array.isArray(data)) {
            return data;
        } else if (data.data && Array.isArray(data.data)) {
            return data.data;
        } else {
            console.warn("Formato de datos inesperado:", data);
            return [];
        }
        
    } catch (error) {
        console.error("Error en obtenerDatos():", error);
        return [];
    }
}

window.obtenerDatos = obtenerDatos;
console.log("✅ api.js cargado - obtenerDatos disponible");


/*
    // api.js - REEMPLAZA TODO CON ESTO:

async function obtenerDatos() {
    const url = "https://script.google.com/macros/s/AKfycbwYuL92PB7dC3nDuKTbAV9YzIHY3xpD5dLFSHGUN7vhQKIdPwgzTfFHVxfuovRd3NM0Lg/exec";
    
    try {
        const respuesta = await fetch(url + '?action=read', {
            method: 'GET',
            redirect: 'follow',
            mode: 'cors' // Añade esto para GitHub Pages
        });

        if (!respuesta.ok) throw new Error("Error en la respuesta del servidor");

        const data = await respuesta.json();
        return data.data || data; // Depende de cómo estructure tu respuesta Apps Script
    } catch (error) {
        console.error("Error en la petición fetch:", error);
        throw error;
    }
}

// Hacer la función disponible globalmente
window.obtenerDatos = obtenerDatos;
*/