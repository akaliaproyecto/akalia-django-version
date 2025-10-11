from django.shortcuts import render

# Las vistas de registro, login y logout fueron eliminadas porque 
# ahora toda la autenticación se maneja por API REST con tokens

## Ver perfil usuario
# No requiere @login_required porque la autenticación se maneja con token en el cliente
def perfil(request):
    return render(request, "pages/usuario-perfil-ver.html")

## Editar perfil usuario
# No requiere @login_required porque la autenticación se maneja con token en el cliente
def editar_perfil(request):
    # La página solo renderiza el formulario vacío, los datos se cargan desde la API
    return render(request, "pages/usuario-perfil-editar.html")

## Eliminar perfil usuario
# No requiere @login_required porque la eliminación se maneja desde la API
def eliminar_cuenta(request):
    # Esta vista solo renderiza la página, la eliminación se hace por API
    return render(request, "partials/eliminar_cuenta.html")
    