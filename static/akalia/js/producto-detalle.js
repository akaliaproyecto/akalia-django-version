/**
 * producto-detalle.js
 * Maneja la inicialización del carrusel de imágenes en la página de detalle de producto (vista pública)
 */

document.addEventListener('DOMContentLoaded', function() {
    const mainCarousel = document.getElementById('main-carousel');
    const thumbnailsList = document.getElementById('thumbnails');
    
    // Verificar que existen los elementos necesarios
    if (!mainCarousel || !thumbnailsList) {
        console.warn('⚠️ Elementos del carrusel no encontrados');
        return;
    }

    // Verificar que Splide está disponible
    if (typeof Splide === 'undefined') {
        console.error('❌ Splide no está disponible');
        return;
    }

    console.log('✅ Inicializando carrusel de producto público...');

    try {
        // Inicializar el carrusel principal
        const main = new Splide('#main-carousel', {
            type: 'fade',
            rewind: true,
            pagination: false,
            arrows: false,
            heightRatio: 0.7,
        });

        const thumbnailItems = thumbnailsList.getElementsByClassName('thumbnail');
        
        console.log('📸 Thumbnails encontrados:', thumbnailItems.length);

        // Sincronizar thumbnails con el carrusel principal
        main.on('mounted move', function () {
            const thumbnail = thumbnailItems[main.index];
            if (thumbnail) {
                const current = thumbnailsList.querySelector('.is-active');
                if (current) {
                    current.classList.remove('is-active');
                }
                thumbnail.classList.add('is-active');
            }
        });

        // Agregar eventos de click a los thumbnails
        for (let i = 0; i < thumbnailItems.length; i++) {
            thumbnailItems[i].addEventListener('click', function () {
                main.go(i);
            });
        }

        // Montar el carrusel
        main.mount();
        console.log('✅ Carrusel montado correctamente');

    } catch (error) {
        console.error('❌ Error al inicializar el carrusel:', error);
    }
});
