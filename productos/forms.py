from django import forms
from .models import Producto, ProductoImagen
from django.forms import modelformset_factory

class ProductoForm(forms.ModelForm):
    class Meta:
        model = Producto
        fields = ['nombre', 'descripcion', 'precio', 'emprendimiento', 'categoria']

class ProductoImagenForm(forms.ModelForm):
    class Meta:
        model = ProductoImagen
        fields = ['imagen']

ProductoImagenFormSet = modelformset_factory(
    ProductoImagen,
    form=ProductoImagenForm,
    extra=3,  # Puedes ajustar el número de formularios extra
    max_num=10,
    validate_max=True
)