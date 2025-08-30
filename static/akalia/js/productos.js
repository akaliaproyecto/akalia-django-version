// Inicializar el carrusel
var splide = new Splide('#main-carousel', {
  type: 'slide',
  perPage: 1,
  start: 0,
  pagination: false,
  focus: 'center',
});

var thumbnails = document.getElementsByClassName('thumbnail');
var current;
var totalSlides = thumbnails.length;

// Agrega eventos a miniaturas
for (var i = 0; i < thumbnails.length; i++) {
  (function (index) {
    thumbnails[index].addEventListener('click', function () {
      const slides = splide.Components.Slides.get();
      for (let i = 0; i < slides.length; i++) {
        if (slides[i].index === index) {
          splide.go(i);
          break;
        }
      }
    });
  })(i);
}

// Sincronizar la clase activa en miniaturas
splide.on('mounted move', function () {
  var realIndex = splide.index % totalSlides;
  var thumbnail = thumbnails[realIndex];

  if (thumbnail) {
    if (current) current.classList.remove('is-active');
    thumbnail.classList.add('is-active');
    current = thumbnail;
  }
});

splide.mount();


// Eliminar imagen al editar producto

function eliminarImagen(btn, imgId) {
  // Oculta el contenedor de la imagen
  btn.parentElement.style.display = 'none';
  // Marca el input hidden para eliminar en el POST
  btn.parentElement.querySelector('input[type=hidden][name="eliminar_imagen_' + imgId + '"]').value = '1';
}

