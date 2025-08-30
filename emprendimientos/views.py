from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from .forms import EmprendimientoForm
from .models import Emprendimiento
from productos.models import Producto

# Listar emprendimientos
def listar_emprendimientos(request):
    emprendimientos = Emprendimiento.objects.filter(propietario=request.user)
    return render(request, "pages/usuario-emprendimientos-listar.html", {"emprendimientos": emprendimientos})


# Ver detalle de un emprendimiento
def detalle_emprendimiento(request, pk):
    emprendimiento = get_object_or_404(Emprendimiento, pk=pk, propietario=request.user)
    productos = Producto.objects.filter(emprendimiento=emprendimiento)
    return render(request, "pages/usuario-emprendimiento-ver.html", {"emprendimiento": emprendimiento, "productos": productos})


# Crear emprendimiento
@login_required
def crear_emprendimiento(request):
    if request.method == "POST":
        form = EmprendimientoForm(request.POST, request.FILES)
        if form.is_valid():
            emprendimiento = form.save(commit=False)
            emprendimiento.propietario = request.user
            emprendimiento.save()
            return redirect('emprendimientos:detalle_emprendimiento', pk=emprendimiento.pk)
    else:
        form = EmprendimientoForm()
    return render(request, "pages/usuario-emprendimiento-crear.html", {"form": form})

# Editar emprendimiento
@login_required
def editar_emprendimiento(request, pk):
    try:
        emprendimiento = Emprendimiento.objects.get(pk=pk, propietario=request.user)
    except Emprendimiento.DoesNotExist:
        return render(request, 'pages/error.html')
    if request.method == "POST":
        form = EmprendimientoForm(request.POST, request.FILES, instance=emprendimiento)
        if form.is_valid():
            form.save()
            return redirect('emprendimientos:listar_emprendimientos')
    else:
        form = EmprendimientoForm(instance=emprendimiento)
    return render(request, "pages/usuario-emprendimiento-editar.html", {"form": form, "emprendimiento": emprendimiento})

# Eliminar emprendimiento
@login_required
def eliminar_emprendimiento(request, pk):
    emprendimiento = get_object_or_404(Emprendimiento, pk=pk, propietario=request.user)
    if request.method == "POST":  # seguridad extra: solo POST puede borrar
        emprendimiento.delete()
        return redirect('emprendimientos:listar_emprendimientos')
    return render(request, "partials/emprendimiento-eliminar.html", {"emprendimiento": emprendimiento})
