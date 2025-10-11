// emprendimientos-api.js - Gestión de emprendimientos vía API REST

/**
 * Listar todos los emprendimientos o los emprendimientos del usuario
 * @param {boolean} misEmprendimientos - Si es true, listar solo emprendimientos del usuario actual
 */
async function listarEmprendimientos(misEmprendimientos = false) {
    try {
        const url = misEmprendimientos ? '/api/emprendimientos/?mis_emprendimientos=true' : '/api/emprendimientos/';
        console.log('Listando emprendimientos:', url);
        const response = await fetchAuth(url);
        
        // Leer respuesta como texto primero
        const responseText = await response.text();
        
        if (!response.ok) {
            let errorMessage = 'Error al listar emprendimientos';
            try {
                const error = JSON.parse(responseText);
                errorMessage = error.message || error.detail || errorMessage;
            } catch (e) {
                // Si no es JSON válido
                console.error('Respuesta no-JSON del servidor:', responseText);
                errorMessage = `Error ${response.status}: ${response.statusText}`;
            }
            throw new Error(errorMessage);
        }
        
        // Parsear respuesta exitosa
        const data = JSON.parse(responseText);
        console.log('Emprendimientos obtenidos:', data);
        return data;
    } catch (error) {
        console.error('Error en listarEmprendimientos:', error);
        mostrarToast(error.message || 'Error al listar emprendimientos', 'error');
        throw error;
    }
}

/**
 * Obtener un emprendimiento específico
 * @param {number} id - ID del emprendimiento
 */
async function obtenerEmprendimiento(id) {
    try {
        console.log(`Obteniendo emprendimiento ${id}...`);
        const response = await fetchAuth(`/api/emprendimientos/${id}/`);
        
        // Leer respuesta como texto primero
        const responseText = await response.text();
        
        if (!response.ok) {
            let errorMessage = 'Error al obtener emprendimiento';
            try {
                const error = JSON.parse(responseText);
                errorMessage = error.message || error.detail || errorMessage;
            } catch (e) {
                // Si no es JSON válido
                console.error('Respuesta no-JSON del servidor:', responseText);
                errorMessage = `Error ${response.status}: ${response.statusText}`;
            }
            throw new Error(errorMessage);
        }
        
        // Parsear respuesta exitosa
        const data = JSON.parse(responseText);
        console.log('Emprendimiento obtenido:', data);
        return data;
    } catch (error) {
        console.error('Error en obtenerEmprendimiento:', error);
        mostrarToast(error.message || 'Error al obtener emprendimiento', 'error');
        throw error;
    }
}

/**
 * Crear un nuevo emprendimiento
 * @param {FormData} formData - FormData con los datos del emprendimiento (incluye archivos)
 */
async function crearEmprendimiento(formData) {
    try {
        console.log('Creando emprendimiento...');
        
        // No incluir Content-Type en headers cuando se envía FormData
        // fetch lo configurará automáticamente con el boundary correcto
        const response = await fetchAuth('/api/emprendimientos/', {
            method: 'POST',
            body: formData
        });
        
        // Leer respuesta como texto primero
        const responseText = await response.text();
        
        if (!response.ok) {
            let errorMessage = 'Error al crear emprendimiento';
            try {
                const error = JSON.parse(responseText);
                console.error('Error del servidor:', error);
                
                // Mostrar errores de validación
                if (error && typeof error === 'object') {
                    if (error.detail) {
                        errorMessage = error.detail;
                    } else {
                        const errores = Object.entries(error)
                            .map(([campo, mensajes]) => {
                                const mensajesArray = Array.isArray(mensajes) ? mensajes : [mensajes];
                                return `${campo}: ${mensajesArray.join(', ')}`;
                            })
                            .join('\n');
                        errorMessage = errores;
                    }
                }
            } catch (e) {
                console.error('Respuesta no-JSON del servidor:', responseText);
                errorMessage = `Error ${response.status}: ${response.statusText}`;
            }
            throw new Error(errorMessage);
        }
        
        const data = JSON.parse(responseText);
        console.log('Emprendimiento creado:', data);
        mostrarToast('Emprendimiento creado exitosamente', 'success');
        return data;
    } catch (error) {
        console.error('Error en crearEmprendimiento:', error);
        mostrarToast(error.message || 'Error al crear emprendimiento', 'error');
        throw error;
    }
}

/**
 * Actualizar un emprendimiento existente
 * @param {number} id - ID del emprendimiento
 * @param {FormData} formData - FormData con los datos actualizados
 */
async function actualizarEmprendimiento(id, formData) {
    try {
        console.log(`Actualizando emprendimiento ${id}...`);
        
        // Usar PATCH en lugar de PUT para actualizaciones parciales
        const response = await fetchAuth(`/api/emprendimientos/${id}/`, {
            method: 'PATCH',
            body: formData
        });
        
        // Leer respuesta como texto primero
        const responseText = await response.text();
        
        if (!response.ok) {
            let errorMessage = 'Error al actualizar emprendimiento';
            try {
                const error = JSON.parse(responseText);
                console.error('Error del servidor:', error);
                
                // Mostrar errores de validación
                if (error && typeof error === 'object') {
                    if (error.detail) {
                        errorMessage = error.detail;
                    } else {
                        const errores = Object.entries(error)
                            .map(([campo, mensajes]) => {
                                const mensajesArray = Array.isArray(mensajes) ? mensajes : [mensajes];
                                return `${campo}: ${mensajesArray.join(', ')}`;
                            })
                            .join('\n');
                        errorMessage = errores;
                    }
                }
            } catch (e) {
                console.error('Respuesta no-JSON del servidor:', responseText);
                errorMessage = `Error ${response.status}: ${response.statusText}`;
            }
            throw new Error(errorMessage);
        }
        
        const data = JSON.parse(responseText);
        console.log('Emprendimiento actualizado:', data);
        mostrarToast('Emprendimiento actualizado exitosamente', 'success');
        return data;
    } catch (error) {
        console.error('Error en actualizarEmprendimiento:', error);
        mostrarToast(error.message || 'Error al actualizar emprendimiento', 'error');
        throw error;
    }
}

/**
 * Eliminar un emprendimiento
 * @param {number} id - ID del emprendimiento
 */
async function eliminarEmprendimiento(id) {
    try {
        console.log(`Eliminando emprendimiento ${id}...`);
        
        const confirmacion = confirm('¿Estás seguro de que deseas eliminar este emprendimiento?');
        if (!confirmacion) {
            return false;
        }
        
        const response = await fetchAuth(`/api/emprendimientos/${id}/`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al eliminar emprendimiento');
        }
        
        console.log('Emprendimiento eliminado exitosamente');
        mostrarToast('Emprendimiento eliminado exitosamente', 'success');
        return true;
    } catch (error) {
        console.error('Error en eliminarEmprendimiento:', error);
        mostrarToast(error.message || 'Error al eliminar emprendimiento', 'error');
        throw error;
    }
}

/**
 * Cargar datos del emprendimiento en el formulario de edición
 * @param {string} formId - ID del formulario
 * @param {number} emprendimientoId - ID del emprendimiento a cargar
 */
async function cargarEmprendimientoEnFormulario(formId, emprendimientoId) {
    try {
        const emprendimiento = await obtenerEmprendimiento(emprendimientoId);
        const form = document.getElementById(formId);
        
        if (!form) {
            console.error(`Formulario con ID ${formId} no encontrado`);
            return;
        }
        
        // Llenar los campos del formulario
        const campos = ['nombre', 'descripcion'];
        campos.forEach(campo => {
            const input = form.querySelector(`[name="${campo}"]`);
            if (input && emprendimiento[campo]) {
                input.value = emprendimiento[campo];
            }
        });
        
        // Mostrar logo actual si existe
        if (emprendimiento.logo) {
            const logoPreview = form.querySelector('#logo-preview');
            if (logoPreview) {
                logoPreview.src = emprendimiento.logo;
                logoPreview.style.display = 'block';
            }
        }
        
        console.log('Datos del emprendimiento cargados en el formulario');
    } catch (error) {
        console.error('Error al cargar emprendimiento en formulario:', error);
    }
}

/**
 * Configurar formulario de emprendimiento para usar API
 * @param {string} formId - ID del formulario
 * @param {string} modo - 'crear' o 'editar'
 * @param {number} emprendimientoId - ID del emprendimiento (solo para editar)
 */
function configurarFormularioEmprendimiento(formId, modo = 'crear', emprendimientoId = null) {
    const form = document.getElementById(formId);
    
    if (!form) {
        console.error(`Formulario con ID ${formId} no encontrado`);
        return;
    }
    
    // Si es modo edición, cargar los datos
    if (modo === 'editar' && emprendimientoId) {
        cargarEmprendimientoEnFormulario(formId, emprendimientoId);
    }
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Crear FormData desde el formulario
        const formData = new FormData(form);
        
        // Si el campo logo está vacío y es edición, eliminarlo del FormData
        // para no sobrescribir el logo existente
        if (modo === 'editar' && formData.get('logo').size === 0) {
            formData.delete('logo');
        }
        
        console.log('FormData a enviar:', Array.from(formData.entries()));
        
        try {
            let resultado;
            if (modo === 'crear') {
                resultado = await crearEmprendimiento(formData);
                // Redirigir a la lista de emprendimientos
                setTimeout(() => {
                    window.location.href = '/mis-emprendimientos/listar-emprendimientos/';
                }, 1500);
            } else if (modo === 'editar' && emprendimientoId) {
                resultado = await actualizarEmprendimiento(emprendimientoId, formData);
                // Redirigir a la lista de emprendimientos
                setTimeout(() => {
                    window.location.href = '/mis-emprendimientos/listar-emprendimientos/';
                }, 1500);
            }
        } catch (error) {
            console.error('Error al guardar emprendimiento:', error);
        }
    });
    
    console.log(`Formulario ${formId} configurado para ${modo} emprendimiento vía API REST`);
}

/**
 * Configurar botón de eliminar emprendimiento
 * @param {string} buttonId - ID del botón de eliminar
 * @param {number} emprendimientoId - ID del emprendimiento
 * @param {string} redirectUrl - URL a la que redirigir después de eliminar
 */
function configurarBotonEliminar(buttonId, emprendimientoId, redirectUrl = '/emprendimientos/') {
    const button = document.getElementById(buttonId);
    
    if (!button) {
        console.error(`Botón con ID ${buttonId} no encontrado`);
        return;
    }
    
    button.addEventListener('click', async (e) => {
        e.preventDefault();
        
        try {
            const eliminado = await eliminarEmprendimiento(emprendimientoId);
            if (eliminado) {
                setTimeout(() => {
                    window.location.href = redirectUrl;
                }, 1500);
            }
        } catch (error) {
            console.error('Error al eliminar:', error);
        }
    });
    
    console.log(`Botón de eliminar configurado para emprendimiento ${emprendimientoId}`);
}

// Inicialización automática al cargar el DOM
document.addEventListener('DOMContentLoaded', () => {
    // Detectar formulario de crear emprendimiento
    const formCrear = document.getElementById('form-agregar-emprendimiento');
    if (formCrear) {
        configurarFormularioEmprendimiento('form-agregar-emprendimiento', 'crear');
    }
    
    // Detectar formulario de editar emprendimiento
    const formEditar = document.getElementById('form-editar-emprendimiento');
    if (formEditar) {
        // Obtener el ID del emprendimiento desde un data attribute
        const emprendimientoId = formEditar.dataset.emprendimientoId;
        if (emprendimientoId) {
            configurarFormularioEmprendimiento('form-editar-emprendimiento', 'editar', parseInt(emprendimientoId));
        }
    }
});

console.log('emprendimientos-api.js cargado');
