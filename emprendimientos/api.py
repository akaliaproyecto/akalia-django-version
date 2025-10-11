from rest_framework import viewsets, permissions, serializers
from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .models import Emprendimiento
from core.permissions import IsOwnerOrReadOnly


class EmprendimientoSerializer(serializers.ModelSerializer):
    propietario = serializers.ReadOnlyField(source='propietario.id')
    
    class Meta:
        model = Emprendimiento
        fields = ('id', 'propietario', 'nombre', 'descripcion', 'logo', 'creado', 'actualizado', 'activo')
        read_only_fields = ('propietario', 'creado', 'actualizado')


class EmprendimientoViewSet(viewsets.ModelViewSet):
    queryset = Emprendimiento.objects.all()
    serializer_class = EmprendimientoSerializer

    def get_permissions(self):
        # siempre autenticar; object-level permission se aplica en has_object_permission
        permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]
        return [p() for p in permission_classes]
    
    def get_queryset(self):
        """
        Filtrar emprendimientos según el contexto:
        - Si hay parámetro 'mis_emprendimientos', retorna solo los del usuario actual
        - Si no, retorna todos los emprendimientos (para visualización pública)
        """
        user = self.request.user
        if user.is_authenticated:
            # Si hay un parámetro 'mis_emprendimientos', filtrar por propietario
            if self.request.query_params.get('mis_emprendimientos'):
                return Emprendimiento.objects.filter(propietario=user)
        return Emprendimiento.objects.all()
    
    def perform_create(self, serializer):
        """Al crear un emprendimiento, asignar automáticamente el propietario"""
        serializer.save(propietario=self.request.user)


router = DefaultRouter()
router.register(r'emprendimientos', EmprendimientoViewSet, basename='emprendimiento')

urlpatterns = [
    path('', include(router.urls)),
]
