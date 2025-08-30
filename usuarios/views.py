from urllib import request
from django.shortcuts import render, redirect
from .forms import RegistroForm, LoginForm, EditarPerfilForm
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.views import LoginView
from django.contrib.auth.decorators import login_required
from django.contrib import messages


## Registro usuario
def registro(request):
    if request.method == "POST":
        form = RegistroForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            messages.success(request, "¡Registro exitoso! Bienvenido a Akalia.")
            return redirect("core:home")  # o "core:inicio" según tu url
    else:
        form = RegistroForm()
    # Renderiza el home y pasa el formulario para mostrar el modal con errores si los hay
    return render(request, "pages/index.html", {"form": form})

## Ver perfil usuario
@login_required
def perfil(request):
    return render(request, "pages/usuario-perfil-ver.html", {"usuario": request.user})

## Editar perfil usuario
@login_required
def editar_perfil(request):
    if request.method == "POST":
        form = EditarPerfilForm(request.POST, instance=request.user)
        if form.is_valid():
            form.save()
            return redirect("usuarios:perfil")
    else:
        form = EditarPerfilForm(instance=request.user)
    return render(request, "pages/usuario-perfil-editar.html", {"form": form})

## Eliminar perfil usuario
@login_required
def eliminar_cuenta(request):
    if request.method == "POST":
        user = request.user
        logout(request)  # cerramos sesión antes de borrar
        user.delete()
        return redirect("core:inicio")
    return render(request, "partials/eliminar_cuenta.html")


class AkaliaLoginView(LoginView):
    template_name = "partials/modal-login.html"
    authentication_form = LoginForm

    def form_valid(self, form):
        # Login usando username (email) y password
        username = form.cleaned_data.get('username')
        password = form.cleaned_data.get('password')
        user = authenticate(self.request, username=username, password=password)
        if user is not None:
            login(self.request, user)
            return redirect('/')
        else:
            form.add_error(None, 'Credenciales incorrectas.')
            return self.form_invalid(form)

def akalia_logout(request):
    logout(request)
    return redirect('/')
    