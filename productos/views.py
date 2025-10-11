from django.shortcuts import render, get_object_or_404
from .models import Producto, Categoria

def lista_productos(request):
	# La página solo renderiza el template, los productos se cargan desde la API
	return render(request, 'pages/usuario-productos-listar.html')

def detalle_producto(request, pk):
	# Obtener el producto para pasar el ID a la plantilla
	producto = get_object_or_404(Producto, pk=pk)
	# La página renderiza el template, los datos se cargan desde la API
	return render(request, 'pages/usuario-producto-ver.html', {'producto': producto})


# No requiere @login_required porque la creación se maneja desde la API
def crear_producto(request):
	# La página solo renderiza el formulario, la creación se hace por API
	categorias = Categoria.objects.all()
	return render(request, 'pages/usuario-producto-crear.html', {
		'categorias': categorias,
		'accion': 'Crear'
	})

# No requiere @login_required porque la edición se maneja desde la API
def editar_producto(request, pk):
	# Obtener el producto para pasar el ID a la plantilla
	producto = get_object_or_404(Producto, pk=pk)
	categorias = Categoria.objects.all()
	# La página renderiza el formulario, los datos se cargan desde la API
	return render(request, 'pages/usuario-producto-editar.html', {
		'accion': 'Editar',
		'producto': producto,
		'categorias': categorias,
	})

# La vista de eliminar_producto fue eliminada porque 
# ahora la eliminación se maneja por API REST
