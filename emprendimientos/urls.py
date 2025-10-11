from django.urls import path
from . import views

app_name = 'emprendimientos'

urlpatterns = [
    path('crear-emprendimiento/', views.crear_emprendimiento, name='crear_emprendimiento'),
    path('editar-emprendimiento/<int:pk>/', views.editar_emprendimiento, name='editar_emprendimiento'),
    path('listar-emprendimientos/', views.listar_emprendimientos, name='listar_emprendimientos'),
    path('detalle-emprendimiento/<int:pk>/', views.detalle_emprendimiento, name='detalle_emprendimiento'),
    # La ruta de eliminar ahora se maneja por API
]