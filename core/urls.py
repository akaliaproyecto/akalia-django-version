from django.urls import path
from . import views

app_name = "core"

urlpatterns = [
    path("", views.home, name="home"),
    path("productos/", views.productos, name="productos"),
    path("productos/<int:pk>/", views.detalle_producto, name="detalle_producto"),
    path("contactanos/", views.contactanos, name="contactanos"),
]
