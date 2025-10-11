// productos-api.js - Gestión de productos vía API REST

/**
 * Listar todos los productos o los productos del usuario
 * @param {boolean} misProductos - Si es true, listar solo productos del usuario actual
 */
async function listarProductos(misProductos = false) {
    try {
        const url = misProductos ? '/api/productos/?mis_productos=true' : '/api/productos/';
        console.log('Listando productos:', url);
        
        const response = await fetchAuth(url);
        
        // Leer respuesta como texto primero
        const responseText = await response.text();
        
        if (!response.ok) {
            let errorMessage = 'Error al listar productos';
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
        console.log('Productos obtenidos:', data);
        return data;
    } catch (error) {
        console.error('Error en listarProductos:', error);
        mostrarToast(error.message || 'Error al listar productos', 'error');
        throw error;
    }
}

/**
 * Obtener un producto específico
 * @param {number} id - ID del producto
 */
async function obtenerProducto(id) {
    try {
        console.log(`Obteniendo producto ${id}...`);
        const response = await fetchAuth(`/api/productos/${id}/`);
        
        // Leer respuesta como texto primero
        const responseText = await response.text();
        
        if (!response.ok) {
            let errorMessage = 'Error al obtener producto';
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
        console.log('Producto obtenido:', data);
        return data;
    } catch (error) {
        console.error('Error en obtenerProducto:', error);
        mostrarToast(error.message || 'Error al obtener producto', 'error');
        throw error;
    }
}

/**
 * Listar todas las categorías
 */
async function listarCategorias() {
    try {
        console.log('Listando categorías...');
        const response = await fetch('/api/categorias/');
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al listar categorías');
        }
        
        const data = await response.json();
        console.log('Categorías obtenidas:', data);
        return data;
    } catch (error) {
        console.error('Error en listarCategorias:', error);
        mostrarToast(error.message || 'Error al listar categorías', 'error');
        throw error;
    }
}

/**
 * Crear un nuevo producto
 * @param {Object} datosProducto - Datos del producto (nombre, descripcion, precio, categoria, emprendimiento_id)
 * @param {FileList} imagenes - Lista de archivos de imagen
 */
async function crearProducto(datosProducto, imagenes) {
    try {
        console.log('Creando producto...');
        
        // Crear FormData para enviar archivos
        const formData = new FormData();
        
        // Agregar datos del producto
        Object.entries(datosProducto).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== '') {
                formData.append(key, value);
            }
        });
        
        // Agregar imágenes
        if (imagenes && imagenes.length > 0) {
            for (let i = 0; i < imagenes.length; i++) {
                formData.append('imagenes', imagenes[i]);
            }
        }
        
        console.log('FormData a enviar:', Array.from(formData.entries()));
        
        const response = await fetchAuth('/api/productos/', {
            method: 'POST',
            body: formData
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
            throw new Error('Error al crear producto');
        }
        
        const data = await response.json();
        console.log('Producto creado:', data);
        mostrarToast('Producto creado exitosamente', 'success');
        return data;
    } catch (error) {
        console.error('Error en crearProducto:', error);
        mostrarToast(error.message || 'Error al crear producto', 'error');
        throw error;
    }
}

/**
 * Actualizar un producto existente
 * @param {number} id - ID del producto
 * @param {Object} datosProducto - Datos a actualizar
 * @param {FileList} imagenes - Nuevas imágenes (opcional)
 */
async function actualizarProducto(id, datosProducto, imagenes = null) {
    try {
        console.log(`Actualizando producto ${id}...`);
        
        // Crear FormData
        const formData = new FormData();
        
        // Agregar datos del producto (solo los que no estén vacíos)
        Object.entries(datosProducto).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== '') {
                formData.append(key, value);
            }
        });
        
        // Agregar nuevas imágenes si hay
        if (imagenes && imagenes.length > 0) {
            for (let i = 0; i < imagenes.length; i++) {
                formData.append('imagenes', imagenes[i]);
            }
        }
        
        console.log('FormData a enviar:', Array.from(formData.entries()));
        
        const response = await fetchAuth(`/api/productos/${id}/`, {
            method: 'PATCH',
            body: formData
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
            throw new Error('Error al actualizar producto');
        }
        
        const data = await response.json();
        console.log('Producto actualizado:', data);
        mostrarToast('Producto actualizado exitosamente', 'success');
        return data;
    } catch (error) {
        console.error('Error en actualizarProducto:', error);
        mostrarToast(error.message || 'Error al actualizar producto', 'error');
        throw error;
    }
}

/**
 * Eliminar un producto
 * @param {number} id - ID del producto
 */
async function eliminarProducto(id) {
    try {
        console.log(`Eliminando producto ${id}...`);
        
        const confirmacion = confirm('¿Estás seguro de que deseas eliminar este producto?');
        if (!confirmacion) {
            return false;
        }
        
        const response = await fetchAuth(`/api/productos/${id}/`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al eliminar producto');
        }
        
        console.log('Producto eliminado exitosamente');
        mostrarToast('Producto eliminado exitosamente', 'success');
        return true;
    } catch (error) {
        console.error('Error en eliminarProducto:', error);
        mostrarToast(error.message || 'Error al eliminar producto', 'error');
        throw error;
    }
}

/**
 * Agregar una imagen a un producto existente
 * @param {number} productoId - ID del producto
 * @param {File} imagen - Archivo de imagen
 */
async function agregarImagenProducto(productoId, imagen) {
    try {
        console.log(`Agregando imagen al producto ${productoId}...`);
        
        const formData = new FormData();
        formData.append('producto_id', productoId);
        formData.append('imagen', imagen);
        
        const response = await fetchAuth('/api/producto-imagenes/', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al agregar imagen');
        }
        
        const data = await response.json();
        console.log('Imagen agregada:', data);
        mostrarToast('Imagen agregada exitosamente', 'success');
        return data;
    } catch (error) {
        console.error('Error en agregarImagenProducto:', error);
        mostrarToast(error.message || 'Error al agregar imagen', 'error');
        throw error;
    }
}

/**
 * Eliminar una imagen de un producto
 * @param {number} imagenId - ID de la imagen
 */
async function eliminarImagenProducto(imagenId) {
    try {
        console.log(`Eliminando imagen ${imagenId}...`);
        
        const response = await fetchAuth(`/api/producto-imagenes/${imagenId}/`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al eliminar imagen');
        }
        
        console.log('Imagen eliminada exitosamente');
        mostrarToast('Imagen eliminada exitosamente', 'success');
        return true;
    } catch (error) {
        console.error('Error en eliminarImagenProducto:', error);
        mostrarToast(error.message || 'Error al eliminar imagen', 'error');
        throw error;
    }
}

/**
 * Cargar datos del producto en el formulario de edición
 * @param {string} formId - ID del formulario
 * @param {number} productoId - ID del producto a cargar
 */
async function cargarProductoEnFormulario(formId, productoId) {
    try {
        const producto = await obtenerProducto(productoId);
        const form = document.getElementById(formId);
        
        if (!form) {
            console.error(`Formulario con ID ${formId} no encontrado`);
            return;
        }
        
        // Llenar los campos del formulario
        const campos = {
            'nombre': producto.nombre,
            'descripcion': producto.descripcion,
            'precio': producto.precio,
            'categoria': producto.categoria,
            'emprendimiento_id': producto.emprendimiento
        };
        
        Object.entries(campos).forEach(([campo, valor]) => {
            const input = form.querySelector(`[name="${campo}"]`);
            if (input && valor) {
                input.value = valor;
            }
        });
        
        // Mostrar imágenes actuales
        if (producto.imagenes && producto.imagenes.length > 0) {
            const imagenesContainer = form.querySelector('#imagenes-actuales');
            if (imagenesContainer) {
                imagenesContainer.innerHTML = '';
                producto.imagenes.forEach(img => {
                    const imgElement = document.createElement('div');
                    imgElement.className = 'imagen-preview';
                    imgElement.innerHTML = `
                        <img src="${img.imagen}" alt="Imagen del producto">
                        <button type="button" class="btn-eliminar-imagen" data-imagen-id="${img.id}">Eliminar</button>
                    `;
                    imagenesContainer.appendChild(imgElement);
                    
                    // Agregar event listener para eliminar imagen
                    imgElement.querySelector('.btn-eliminar-imagen').addEventListener('click', async () => {
                        await eliminarImagenProducto(img.id);
                        imgElement.remove();
                    });
                });
            }
        }
        
        console.log('Datos del producto cargados en el formulario');
    } catch (error) {
        console.error('Error al cargar producto en formulario:', error);
    }
}

/**
 * Configurar formulario de producto para usar API
 * @param {string} formId - ID del formulario
 * @param {string} modo - 'crear' o 'editar'
 * @param {number} productoId - ID del producto (solo para editar)
 */
function configurarFormularioProducto(formId, modo = 'crear', productoId = null) {
    const form = document.getElementById(formId);
    
    if (!form) {
        console.error(`Formulario con ID ${formId} no encontrado`);
        return;
    }
    
    // Si es modo edición, cargar los datos
    if (modo === 'editar' && productoId) {
        cargarProductoEnFormulario(formId, productoId);
    }
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(form);
        const datosProducto = {};
        
        // Extraer datos (excluyendo imágenes)
        for (const [key, value] of formData.entries()) {
            if (key !== 'imagenes' && value.trim() !== '') {
                datosProducto[key] = value.trim();
            }
        }
        
        // Obtener archivos de imagen
        const imagenesInput = form.querySelector('input[name="imagenes"]');
        const imagenes = imagenesInput ? imagenesInput.files : null;
        
        console.log('Datos a enviar:', datosProducto);
        console.log('Imágenes:', imagenes);
        
        try {
            let resultado;
            if (modo === 'crear') {
                resultado = await crearProducto(datosProducto, imagenes);
                // Redirigir al detalle del producto creado
                setTimeout(() => {
                    window.location.href = `/productos/${resultado.id}/`;
                }, 1500);
            } else if (modo === 'editar' && productoId) {
                resultado = await actualizarProducto(productoId, datosProducto, imagenes);
                // Recargar los datos actualizados
                await cargarProductoEnFormulario(formId, productoId);
            }
        } catch (error) {
            console.error('Error al guardar producto:', error);
        }
    });
    
    console.log(`Formulario ${formId} configurado para ${modo} producto vía API REST`);
}

/**
 * Configurar botón de eliminar producto
 * @param {string} buttonId - ID del botón de eliminar
 * @param {number} productoId - ID del producto
 * @param {string} redirectUrl - URL a la que redirigir después de eliminar
 */
function configurarBotonEliminarProducto(buttonId, productoId, redirectUrl = '/productos/') {
    const button = document.getElementById(buttonId);
    
    if (!button) {
        console.error(`Botón con ID ${buttonId} no encontrado`);
        return;
    }
    
    button.addEventListener('click', async (e) => {
        e.preventDefault();
        
        try {
            const eliminado = await eliminarProducto(productoId);
            if (eliminado) {
                setTimeout(() => {
                    window.location.href = redirectUrl;
                }, 1500);
            }
        } catch (error) {
            console.error('Error al eliminar:', error);
        }
    });
    
    console.log(`Botón de eliminar configurado para producto ${productoId}`);
}

// Inicialización automática al cargar el DOM
document.addEventListener('DOMContentLoaded', () => {
    // Detectar formulario de crear producto
    const formCrear = document.getElementById('form-agregar-producto');
    if (formCrear) {
        configurarFormularioProducto('form-agregar-producto', 'crear');
    }
    
    // Detectar formulario de editar producto
    const formEditar = document.getElementById('form-editar-producto');
    if (formEditar) {
        // Obtener el ID del producto desde un data attribute
        const productoId = formEditar.dataset.productoId;
        if (productoId) {
            configurarFormularioProducto('form-editar-producto', 'editar', parseInt(productoId));
        }
    }
});

console.log('productos-api.js cargado');
