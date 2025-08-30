from django import forms
from .models import Emprendimiento

class EmprendimientoForm(forms.ModelForm):
    class Meta:
        model = Emprendimiento
        fields = ['nombre', 'descripcion', 'logo']