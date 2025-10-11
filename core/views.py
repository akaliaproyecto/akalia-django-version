from django.shortcuts import render, get_object_or_404
from productos.models import Categoria, Producto, ProductoImagen
from usuarios.forms import LoginForm


def home(request):
    productos = Producto.objects.all()
    categorias = Categoria.objects.all()
    imagenes = ProductoImagen.objects.all()
    login_form = LoginForm()
    return render(request, "pages/index.html", {"categorias": categorias, "productos": productos, "imagenes": imagenes, "form": login_form})

def productos(request):
    productos = Producto.objects.all()
    categorias = Categoria.objects.all()
    imagenes = ProductoImagen.objects.all()
    login_form = LoginForm()
    return render(request, "pages/productos-catalogo.html", {"productos": productos, "categorias": categorias, "imagenes": imagenes, "form": login_form})

def detalle_producto(request, pk):
    producto = get_object_or_404(Producto, pk=pk)
    categorias = Categoria.objects.all()
    imagenes = ProductoImagen.objects.all()
    # Muestra la vista pública del producto
    login_form = LoginForm()
    return render(request, 'pages/producto-detalle.html', {'producto': producto, "categorias": categorias, "imagenes": imagenes, "form": login_form})

def contactanos(request):
    categorias = Categoria.objects.all()
    login_form = LoginForm()
    return render(request, "pages/contactanos.html", {"form": login_form, "categorias": categorias})
