from rest_framework import serializers
from django.contrib.auth import get_user_model
from rest_framework.exceptions import ValidationError

User = get_user_model()


class UsuarioSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    telefono = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    username = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = User
        # Exponer solo campos seguros y necesarios
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'telefono', 'rol', 'password')
        read_only_fields = ('id',)
        extra_kwargs = {
            'username': {'required': False}
        }

    def create(self, validated_data):
        # Ensure username uses email if not provided and normalize to lowercase
        password = validated_data.pop('password', None)
        email = validated_data.get('email') or ''
        
        # Normalizar email
        if email:
            validated_data['email'] = email.lower()
        
        # Usar email como username si no se proporciona
        if 'username' not in validated_data or not validated_data.get('username'):
            validated_data['username'] = (email or '').lower()
        else:
            validated_data['username'] = validated_data['username'].lower()
        
        # Manejar teléfono vacío
        if 'telefono' in validated_data and not validated_data['telefono']:
            validated_data['telefono'] = None

        user = super().create(validated_data)
        if password:
            user.set_password(password)
            user.save()
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        user = super().update(instance, validated_data)
        if password:
            user.set_password(password)
            user.save()
        return user

    def validate(self, attrs):
        # On create, require password
        if not self.instance:
            pwd = attrs.get('password') if 'password' in attrs else self.initial_data.get('password')
            email = attrs.get('email') if 'email' in attrs else self.initial_data.get('email')
            
            if not pwd:
                raise ValidationError({'password': 'Password is required for registration.'})
            if not email:
                raise ValidationError({'email': 'Email is required.'})
            
            # Establecer username igual al email si no se proporciona
            if 'username' not in attrs or not attrs.get('username'):
                attrs['username'] = email
            
            # Validate email uniqueness for username (case-insensitive)
            User = get_user_model()
            username_to_check = attrs.get('username', email)
            if User.objects.filter(username__iexact=username_to_check).exists():
                raise ValidationError({'email': 'A user with that email already exists.'})
        return attrs
