from django.urls import path
from . import views

app_name = 'productos'

urlpatterns = [
    path('productos/', views.lista_productos, name='lista_productos'),
    path('productos/<int:pk>/', views.detalle_producto, name='detalle_producto'),
    path('productos/nuevo/', views.crear_producto, name='crear_producto'),
    path('productos/<int:pk>/editar/', views.editar_producto, name='editar_producto'),
    # La ruta de eliminar ahora se maneja por API
]
