// usuario-perfil.js - Gestión de perfil de usuario vía API REST

/**
 * Obtener el perfil del usuario actual
 */
async function obtenerPerfil() {
    try {
        console.log('Obteniendo perfil del usuario...');
        const response = await fetchAuth('/api/usuarios/me/');
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al obtener perfil');
        }
        
        const data = await response.json();
        console.log('Perfil obtenido:', data);
        return data;
    } catch (error) {
        console.error('Error en obtenerPerfil:', error);
        mostrarToast(error.message || 'Error al obtener el perfil', 'error');
        throw error;
    }
}

/**
 * Editar el perfil del usuario actual
 * @param {Object} datosUsuario - Objeto con los campos a actualizar (nombre, apellidos, telefono, etc.)
 */
async function editarPerfil(datosUsuario) {
    try {
        console.log('Editando perfil:', datosUsuario);
        
        const response = await fetchAuth('/api/usuarios/me/', {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datosUsuario)
        });
        
        if (!response.ok) {
            const error = await response.json();
            console.error('Error del servidor:', error);
            
            // Mostrar errores de validación
            if (error && typeof error === 'object') {
                const errores = Object.entries(error)
                    .map(([campo, mensajes]) => {
                        const mensajesArray = Array.isArray(mensajes) ? mensajes : [mensajes];
                        return `${campo}: ${mensajesArray.join(', ')}`;
                    })
                    .join('\n');
                throw new Error(errores);
            }
            throw new Error('Error al actualizar el perfil');
        }
        
        const data = await response.json();
        console.log('Perfil actualizado:', data);
        mostrarToast('Perfil actualizado exitosamente', 'success');
        return data;
    } catch (error) {
        console.error('Error en editarPerfil:', error);
        mostrarToast(error.message || 'Error al actualizar el perfil', 'error');
        throw error;
    }
}

/**
 * Eliminar la cuenta del usuario actual
 */
async function eliminarCuenta() {
    try {
        console.log('Eliminando cuenta...');
        
        const confirmacion = confirm('¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.');
        if (!confirmacion) {
            return false;
        }
        
        const response = await fetchAuth('/api/usuarios/delete_account/', {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al eliminar la cuenta');
        }
        
        console.log('Cuenta eliminada exitosamente');
        mostrarToast('Cuenta eliminada exitosamente', 'success');
        
        // Limpiar localStorage y redirigir
        localStorage.removeItem('authToken');
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        
        setTimeout(() => {
            window.location.href = '/';
        }, 1500);
        
        return true;
    } catch (error) {
        console.error('Error en eliminarCuenta:', error);
        mostrarToast(error.message || 'Error al eliminar la cuenta', 'error');
        throw error;
    }
}

/**
 * Cargar datos del perfil en el formulario
 * @param {string} formId - ID del formulario donde cargar los datos
 */
async function cargarDatosEnFormulario(formId) {
    try {
        const perfil = await obtenerPerfil();
        const form = document.getElementById(formId);
        
        if (!form) {
            console.error(`Formulario con ID ${formId} no encontrado`);
            return;
        }
        
        // Mapeo de campos del API a campos del formulario
        const camposMapeados = {
            'nombre': perfil.nombre || '',
            'apellidos': perfil.apellidos || '',
            'email': perfil.email || '',
            'telefono': perfil.telefono || '',
            'direccion': perfil.direccion || '',
            'ciudad': perfil.ciudad || '',
            'codigo_postal': perfil.codigo_postal || '',
        };
        
        // Llenar los campos del formulario
        Object.entries(camposMapeados).forEach(([campo, valor]) => {
            const input = form.querySelector(`[name="${campo}"]`);
            if (input) {
                input.value = valor;
            }
        });
        
        console.log('Datos cargados en el formulario:', camposMapeados);
    } catch (error) {
        console.error('Error al cargar datos en formulario:', error);
    }
}

/**
 * Configurar formulario de edición de perfil
 * @param {string} formId - ID del formulario de edición
 */
function configurarFormularioPerfil(formId) {
    const form = document.getElementById(formId);
    
    if (!form) {
        console.error(`Formulario con ID ${formId} no encontrado`);
        return;
    }
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(form);
        const datosUsuario = {};
        
        // Convertir FormData a objeto, excluyendo campos vacíos
        for (const [key, value] of formData.entries()) {
            if (value.trim() !== '') {
                datosUsuario[key] = value.trim();
            }
        }
        
        console.log('Datos a enviar:', datosUsuario);
        
        try {
            await editarPerfil(datosUsuario);
            // Recargar los datos actualizados en el formulario
            await cargarDatosEnFormulario(formId);
        } catch (error) {
            console.error('Error al guardar perfil:', error);
        }
    });
    
    console.log(`Formulario ${formId} configurado para usar API REST`);
}

// Inicialización automática al cargar el DOM
document.addEventListener('DOMContentLoaded', () => {
    // Detectar formulario de editar perfil
    const formPerfil = document.getElementById('form-perfil-editar');
    if (formPerfil) {
        // Cargar los datos del perfil y configurar el formulario
        cargarDatosEnFormulario('form-perfil-editar');
        configurarFormularioPerfil('form-perfil-editar');
    }
});

console.log('usuario-perfil.js cargado');
