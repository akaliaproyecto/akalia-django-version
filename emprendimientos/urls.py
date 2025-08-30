from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

app_name = 'emprendimientos'

urlpatterns = [
    path('crear-emprendimiento/', views.crear_emprendimiento, name='crear_emprendimiento'),
    path('editar-emprendimiento/<int:pk>/', views.editar_emprendimiento, name='editar_emprendimiento'),
    path('listar-emprendimientos/', views.listar_emprendimientos, name='listar_emprendimientos'),
    path('detalle-emprendimiento/<int:pk>/', views.detalle_emprendimiento, name='detalle_emprendimiento'),
    path('eliminar-emprendimiento/<int:pk>/', views.eliminar_emprendimiento, name='eliminar_emprendimiento'),
    
]