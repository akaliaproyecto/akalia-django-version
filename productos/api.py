from rest_framework import viewsets, permissions, serializers
from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .models import Categoria, Producto, ProductoImagen
from core.permissions import IsOwnerOrReadOnly
from rest_framework.renderers import TemplateHTMLRenderer, JSONRenderer
from rest_framework.response import Response

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ('id', 'nombre', 'imagen')


class ProductoImagenSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductoImagen
        fields = ('id', 'producto', 'imagen')
        read_only_fields = ('producto',)


class ProductoSerializer(serializers.ModelSerializer):
    imagenes = ProductoImagenSerializer(many=True, read_only=True)
    emprendimiento = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = Producto
        fields = ('id', 'nombre', 'descripcion', 'precio', 'emprendimiento', 'categoria', 'imagenes', 'creado', 'actualizado', 'activo')
        read_only_fields = ('emprendimiento', 'creado', 'actualizado')


class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer
    permission_classes = [permissions.AllowAny]  # Las categorías son públicas


class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]
    
    def get_queryset(self):
        """Filtrar productos según el contexto"""
        user = self.request.user
        if user.is_authenticated:
            # Si hay un parámetro 'mis_productos', filtrar por emprendimientos del usuario
            if self.request.query_params.get('mis_productos'):
                return Producto.objects.filter(emprendimiento__propietario=user)
        return Producto.objects.all()
    
    def perform_create(self, serializer):
        """Al crear un producto, asignar automáticamente un emprendimiento del usuario"""
        # El emprendimiento debe ser especificado en el request
        emprendimiento_id = self.request.data.get('emprendimiento_id')
        
        if not emprendimiento_id:
            from rest_framework.exceptions import ValidationError
            raise ValidationError({'emprendimiento_id': 'Este campo es requerido'})
        
        from emprendimientos.models import Emprendimiento
        try:
            emprendimiento = Emprendimiento.objects.get(id=emprendimiento_id, propietario=self.request.user)
        except Emprendimiento.DoesNotExist:
            from rest_framework.exceptions import ValidationError
            raise ValidationError({'emprendimiento_id': 'Emprendimiento no encontrado o no tienes permiso'})
        
        producto = serializer.save(emprendimiento=emprendimiento)
        
        # Manejar las imágenes subidas
        imagenes = self.request.FILES.getlist('imagenes')
        for imagen in imagenes:
            ProductoImagen.objects.create(producto=producto, imagen=imagen)


class ProductoImagenViewSet(viewsets.ModelViewSet):
    queryset = ProductoImagen.objects.all()
    serializer_class = ProductoImagenSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]
    
    def perform_create(self, serializer):
        """Crear una imagen asociada a un producto"""
        producto_id = self.request.data.get('producto_id')
        
        if not producto_id:
            from rest_framework.exceptions import ValidationError
            raise ValidationError({'producto_id': 'Este campo es requerido'})
        
        try:
            producto = Producto.objects.get(id=producto_id, emprendimiento__propietario=self.request.user)
        except Producto.DoesNotExist:
            from rest_framework.exceptions import ValidationError
            raise ValidationError({'producto_id': 'Producto no encontrado o no tienes permiso'})
        
        serializer.save(producto=producto)


router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet, basename='categoria')
router.register(r'productos', ProductoViewSet, basename='producto')
router.register(r'producto-imagenes', ProductoImagenViewSet, basename='productoimagen')

urlpatterns = [
    path('', include(router.urls)),
]
