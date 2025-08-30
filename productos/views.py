from urllib import request
from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.utils.decorators import method_decorator
from .models import Producto, ProductoImagen, Categoria
from emprendimientos.models import Emprendimiento
from .forms import ProductoForm, ProductoImagenFormSet

def lista_productos(request):
	emprendimientos_usuario = Emprendimiento.objects.filter(propietario=request.user)
	productos = Producto.objects.filter(activo=True, emprendimiento__in=emprendimientos_usuario)
	if request.user.is_authenticated and request.user.is_user:
		return render(request, 'pages/usuario-productos-listar.html', {'productos': productos})
	else:
		return render(request, 'pages/error.html')

def detalle_producto(request, pk):
	producto = get_object_or_404(Producto, pk=pk)
	# Validar propiedad
	if request.user.is_authenticated and hasattr(producto, 'emprendimiento') and producto.emprendimiento.propietario == request.user:
		return render(request, 'pages/usuario-producto-ver.html', {'producto': producto})
	else:
		return render(request, 'pages/error.html')


@login_required
def crear_producto(request):
	categorias = Categoria.objects.all()
	emprendimientos = Emprendimiento.objects.filter(propietario=request.user)
	error = None
	if request.method == 'POST':
		form = ProductoForm(request.POST)
		imagenes = request.FILES.getlist('imagenes')
		if form.is_valid():
			if not imagenes:
				error = 'Debes subir al menos una imagen.'
			else:
				producto = form.save()
				for file in imagenes:
					ProductoImagen.objects.create(producto=producto, imagen=file)
				return redirect('productos:detalle_producto', pk=producto.pk)
		else:
			error = 'Revisa los datos del formulario.'
	else:
		form = ProductoForm()

	return render(request, 'pages/usuario-producto-crear.html', {
		'form': form,
		'categorias': categorias,
		'emprendimientos': emprendimientos,
		'accion': 'Crear',
		'error': error
	})

@login_required
def editar_producto(request, pk):
	producto = get_object_or_404(Producto, pk=pk)
	# Validar propiedad
	if not (hasattr(producto, 'emprendimiento') and producto.emprendimiento.propietario == request.user):
		return redirect('productos:lista_productos')
	emprendimientos_usuario = Emprendimiento.objects.filter(propietario=request.user)
	categorias = Categoria.objects.all()
	if request.method == 'POST':
		form = ProductoForm(request.POST, request.FILES, instance=producto)
		formset = ProductoImagenFormSet(request.POST, request.FILES, queryset=producto.imagenes.all())
		if form.is_valid():
			producto = form.save()
			# Eliminar imágenes marcadas
			for img in producto.imagenes.all():
				delete_field = f'delete_img_{img.pk}'
				if request.POST.get(delete_field) == '1':
					img.delete()
				else:
					file_field = f'imagen_{img.pk}'
					if file_field in request.FILES:
						img.imagen = request.FILES[file_field]
						img.save()
			# Agregar nuevas imágenes
			for file in request.FILES.getlist('imagenes_nuevas'):
				ProductoImagen.objects.create(producto=producto, imagen=file)
			return redirect('productos:detalle_producto', pk=producto.pk)
	else:
		form = ProductoForm(instance=producto)
		formset = ProductoImagenFormSet(queryset=producto.imagenes.all())
	return render(request, 'pages/usuario-producto-editar.html', {
		'form': form,
		'formset': formset,
		'accion': 'Editar',
		'producto': producto,
		'emprendimientos': emprendimientos_usuario,
		'categorias': categorias,
	})

@login_required
def eliminar_producto(request, pk):
	producto = get_object_or_404(Producto, pk=pk)
	# Validar propiedad
	if not (hasattr(producto, 'emprendimiento') and producto.emprendimiento.propietario == request.user):
		return redirect('productos:lista_productos')
	if request.method == 'POST':
		producto.delete()
		return redirect('productos:lista_productos')
	# La confirmación se realiza por modal, así que solo devolvemos el producto para el modal
	return render(request, 'partials/producto-eliminar.html', {'producto': producto})
