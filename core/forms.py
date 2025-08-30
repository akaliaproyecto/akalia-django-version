from django import forms
from .models import Usuario

class UsuarioForm(forms.ModelForm):
    class Meta:
        model = Usuario
        fields = ['username', 'email', 'rol_usuario', 'estado_usuario', 'telefono', 'es_vendedor']
