from django.urls import path
from . import views

app_name = 'usuarios'

urlpatterns = [
    # Las rutas de registro, login y logout ahora se manejan por API
    # Solo mantenemos las rutas que renderizan templates
    path('perfil/', views.perfil, name='perfil'),
    path('perfil/editar/', views.editar_perfil, name='editar_perfil'),
    path('perfil/eliminar/', views.eliminar_cuenta, name='eliminar_cuenta'),
]