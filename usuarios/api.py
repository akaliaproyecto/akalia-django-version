from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.views import APIView
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from django.contrib.auth import authenticate
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from django.contrib.auth import get_user_model

from .serializers import UsuarioSerializer

User = get_user_model()


class UsuarioViewSet(viewsets.ModelViewSet):
    """ViewSet para listar/editar usuarios. Protegido por token (IsAuthenticated por defecto).

    Nota: si desea que la lista sea visible solo para admin, puede cambiar permission_classes.
    """
    queryset = User.objects.all()
    serializer_class = UsuarioSerializer

    def get_queryset(self):
        # Los usuarios solo pueden ver y editar su propio perfil
        if self.request.user.is_authenticated:
            return User.objects.filter(id=self.request.user.id)
        return User.objects.none()
    
    @action(detail=False, methods=['get', 'put', 'patch'])
    def me(self, request):
        """Endpoint para obtener/actualizar el perfil del usuario actual: /api/usuarios/me/"""
        if request.method == 'GET':
            serializer = self.get_serializer(request.user)
            return Response(serializer.data)
        
        # PUT o PATCH para actualizar
        serializer = self.get_serializer(request.user, data=request.data, partial=(request.method == 'PATCH'))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['delete'])
    def delete_account(self, request):
        """Eliminar la cuenta del usuario actual: /api/usuarios/delete_account/"""
        user = request.user
        user.delete()
        return Response({'message': 'Cuenta eliminada exitosamente'}, status=status.HTTP_204_NO_CONTENT)


class LoginAPIView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        username = request.data.get('username')
        password = request.data.get('password')
        if username is None or password is None:
            return Response({'error': 'Proporciona usuario y contraseña'}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(request, username=username, password=password)
        if not user:
            return Response({'error': 'Credenciales inválidas'}, status=status.HTTP_401_UNAUTHORIZED)

        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key, 
            'user_id': user.id,
            'email': user.email,
            'message': 'Login exitoso'
        })


class LogoutAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        # Delete the token to force re-authentication
        try:
            request.user.auth_token.delete()
        except Exception:
            # If token doesn't exist, ignore
            pass
        return Response({'detail': 'Logged out'}, status=status.HTTP_200_OK)


class RegisterAPIView(APIView):
    """Registro público de usuario. Devuelve token al crear la cuenta."""
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = UsuarioSerializer(data=request.data)
        if serializer.is_valid():
            # Usar el serializer create para manejar set_password
            user = serializer.save()
            token, _ = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key, 
                'user_id': user.id,
                'email': user.email,
                'message': 'Usuario registrado exitosamente'
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Router
router = DefaultRouter()
router.register(r'usuarios', UsuarioViewSet, basename='usuario')

urlpatterns = [
    path('', include(router.urls)),
    path('login/', LoginAPIView.as_view(), name='api-login'),
    path('register/', RegisterAPIView.as_view(), name='api-register'),
    path('logout/', LogoutAPIView.as_view(), name='api-logout'),
]
