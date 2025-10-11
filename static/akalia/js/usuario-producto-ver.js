/**
 * usuario-producto-ver.js
 * Maneja la lógica de la página de detalle de producto para usuarios autenticados (vista privada)
 */

document.addEventListener('DOMContentLoaded', async function() {
    // Obtener el ID del producto de la URL
    const urlParts = window.location.pathname.split('/');
    const productoId = urlParts[urlParts.length - 2]; // El ID está antes del último /
    
    console.log('🔍 URL actual:', window.location.pathname);
    console.log('🆔 ID del producto extraído:', productoId);
    
    if (!productoId || productoId === '') {
        console.error('❌ No se pudo extraer el ID del producto de la URL');
        return;
    }

    try {
        // Cargar datos del producto desde la API
        const producto = await obtenerProducto(productoId);
        
        // Actualizar información del producto
        document.getElementById('producto-nombre').textContent = producto.nombre;
        document.getElementById('producto-precio').textContent = `$ ${producto.precio}`;
        document.getElementById('producto-descripcion').textContent = producto.descripcion || 'Sin descripción';
        document.getElementById('producto-categoria').textContent = producto.categoria_nombre || 'Sin categoría';
        document.getElementById('producto-emprendimiento').textContent = `Hecho por ${producto.emprendimiento_nombre}`;

        // Configurar botones de acción
        document.getElementById('btn-editar-producto').href = `/mis-productos/productos/${productoId}/editar/`;
        document.getElementById('btn-eliminar-producto').onclick = async function() {
            if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
                const eliminado = await eliminarProducto(productoId);
                if (eliminado) {
                    window.location.href = '/mis-productos/';
                }
            }
        };

        // Construir el carrusel de imágenes
        inicializarCarruselProducto(producto);

    } catch (error) {
        console.error('❌ Error al cargar el producto:', error);
        document.getElementById('producto-nombre').textContent = 'Error al cargar el producto';
    }
});

/**
 * Inicializa el carrusel de imágenes del producto
 * @param {Object} producto - Objeto con los datos del producto incluyendo imágenes
 */
function inicializarCarruselProducto(producto) {
    const carouselSlides = document.getElementById('carousel-slides');
    const thumbnails = document.getElementById('thumbnails');
    
    console.log('Elemento carouselSlides:', carouselSlides);
    console.log('Elemento thumbnails:', thumbnails);
    console.log('Producto completo:', producto);
    console.log('Imágenes del producto:', producto.imagenes);
    
    if (producto.imagenes && producto.imagenes.length > 0) {
        // Limpiar placeholder
        carouselSlides.innerHTML = '';
        thumbnails.innerHTML = '';
        
        console.log('✅ Hay', producto.imagenes.length, 'imágenes para cargar');
        
        // Crear slides principales y thumbnails
        producto.imagenes.forEach((img, index) => {
            console.log(`📸 Procesando imagen ${index}:`, img);
            
            // Slide principal
            const li = document.createElement('li');
            li.className = 'splide__slide';
            li.innerHTML = `<img src="${img.imagen}" alt="${producto.nombre}" style="width: 100%; height: auto; object-fit: contain; display: block;">`;
            carouselSlides.appendChild(li);
            console.log(`✅ Slide ${index} agregado al carousel`);
            
            // Thumbnail
            const thumbLi = document.createElement('li');
            thumbLi.className = 'thumbnail';
            thumbLi.innerHTML = `<img src="${img.imagen}" class="img-thumbnail" alt="${producto.nombre}">`;
            thumbnails.appendChild(thumbLi);
            console.log(`✅ Thumbnail ${index} agregado`);
        });
        
        console.log('📊 Estado del DOM después de agregar imágenes:');
        console.log('  - Slides en carousel:', carouselSlides.children.length);
        console.log('  - Thumbnails:', thumbnails.children.length);
        
        // Inicializar Splide
        montarCarruselSplide(carouselSlides, thumbnails);
        
    } else {
        console.error('❌ No hay imágenes para mostrar');
        carouselSlides.innerHTML = '<li class="splide__slide"><div class="text-center text-muted py-5">No hay imágenes disponibles</div></li>';
    }
}

/**
 * Monta el carrusel Splide o un carrusel simple como fallback
 * @param {HTMLElement} carouselSlides - Contenedor de slides
 * @param {HTMLElement} thumbnails - Contenedor de thumbnails
 */
function montarCarruselSplide(carouselSlides, thumbnails) {
    if (typeof Splide !== 'undefined') {
        console.log('✅ Splide está disponible, inicializando carousel...');
        try {
            const main = new Splide('#main-carousel', {
                type: 'fade',
                rewind: true,
                pagination: false,
                arrows: false,
            });
            console.log('✅ Objeto Splide creado:', main);

            const thumbnailsList = document.getElementById('thumbnails');
            const thumbnailItems = thumbnailsList.getElementsByClassName('thumbnail');
            console.log('✅ Thumbnails encontrados:', thumbnailItems.length);

            main.on('mounted move', function () {
                const thumbnail = thumbnailItems[main.index];
                if (thumbnail) {
                    const current = thumbnailsList.querySelector('.is-active');
                    if (current) current.classList.remove('is-active');
                    thumbnail.classList.add('is-active');
                }
            });

            for (let i = 0; i < thumbnailItems.length; i++) {
                thumbnailItems[i].addEventListener('click', function () {
                    main.go(i);
                });
            }

            main.mount();
            console.log('✅ Splide montado correctamente');
        } catch (err) {
            console.error('❌ Error al inicializar Splide:', err);
        }
    } else {
        console.warn('⚠️ Splide no está disponible, mostrando imágenes sin carrusel');
        inicializarCarruselSimple(carouselSlides, thumbnails);
    }
}

/**
 * Inicializa un carrusel simple sin Splide (fallback)
 * @param {HTMLElement} carouselSlides - Contenedor de slides
 * @param {HTMLElement} thumbnails - Contenedor de thumbnails
 */
function inicializarCarruselSimple(carouselSlides, thumbnails) {
    const thumbnailsList = document.getElementById('thumbnails');
    const thumbnailItems = thumbnailsList.getElementsByClassName('thumbnail');
    const mainSlides = carouselSlides.getElementsByClassName('splide__slide');
    
    // Mostrar solo la primera imagen inicialmente
    for (let i = 1; i < mainSlides.length; i++) {
        mainSlides[i].style.display = 'none';
    }
    
    // Agregar evento click a cada thumbnail
    for (let i = 0; i < thumbnailItems.length; i++) {
        thumbnailItems[i].addEventListener('click', function () {
            // Ocultar todas las imágenes principales
            for (let j = 0; j < mainSlides.length; j++) {
                mainSlides[j].style.display = 'none';
            }
            // Mostrar la imagen seleccionada
            mainSlides[i].style.display = 'block';
            
            // Actualizar clase activa en thumbnails
            const current = thumbnailsList.querySelector('.is-active');
            if (current) current.classList.remove('is-active');
            thumbnailItems[i].classList.add('is-active');
        });
    }
    
    // Activar el primer thumbnail
    if (thumbnailItems.length > 0) {
        thumbnailItems[0].classList.add('is-active');
    }
}
