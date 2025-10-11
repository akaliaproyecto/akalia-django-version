from django.shortcuts import render, get_object_or_404
from .models import Emprendimiento

# Listar emprendimientos
def listar_emprendimientos(request):
    # La página solo renderiza el template, los emprendimientos se cargan desde la API
    return render(request, "pages/usuario-emprendimientos-listar.html")


# Ver detalle de un emprendimiento
def detalle_emprendimiento(request, pk):
    # Obtener el emprendimiento para pasar el ID a la plantilla
    emprendimiento = get_object_or_404(Emprendimiento, pk=pk)
    # La página renderiza el template, los datos se cargan desde la API
    return render(request, "pages/usuario-emprendimiento-ver.html", {"emprendimiento": emprendimiento})


# Crear emprendimiento
# No requiere @login_required porque la creación se maneja desde la API
def crear_emprendimiento(request):
    # La página solo renderiza el formulario vacío, la creación se hace por API
    return render(request, "pages/usuario-emprendimiento-crear.html")

# Editar emprendimiento
# No requiere @login_required porque la edición se maneja desde la API
def editar_emprendimiento(request, pk):
    # Obtener el emprendimiento para pasar el ID a la plantilla
    try:
        emprendimiento = Emprendimiento.objects.get(pk=pk)
    except Emprendimiento.DoesNotExist:
        return render(request, 'pages/error.html')
    # La página renderiza el formulario, los datos se cargan desde la API
    return render(request, "pages/usuario-emprendimiento-editar.html", {"emprendimiento": emprendimiento})

# La vista de eliminar_emprendimiento fue eliminada porque 
# ahora la eliminación se maneja por API REST
