from django.contrib import admin
from django.urls import path, include
from core import views as core_views
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
path('admin/', admin.site.urls),
path('cuenta/', include('usuarios.urls', namespace='usuarios')),
    # API endpoints (DRF)
    path('api/', include('usuarios.api')),
    path('api/', include('emprendimientos.api')),
    path('api/', include('productos.api')),
path('mis-emprendimientos/', include('emprendimientos.urls', namespace='emprendimientos')),
path('mis-productos/', include('productos.urls', namespace='productos')),
path("", include("core.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)