from django.db import models
from emprendimientos.models import Emprendimiento
from core.models import BaseModel

class Categoria(BaseModel):
    nombre = models.CharField(max_length=100, unique=True)
    imagen = models.ImageField(upload_to='categorias/', blank=True, null=True)

    def __str__(self):
        return self.nombre

class Producto(BaseModel):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField()
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    emprendimiento = models.ForeignKey(Emprendimiento, on_delete=models.CASCADE)
    categoria = models.ForeignKey(Categoria, default=None, on_delete=models.CASCADE)

    def __str__(self):
        return self.nombre

class ProductoImagen(models.Model):
    producto = models.ForeignKey(Producto, related_name='imagenes', on_delete=models.CASCADE)
    imagen = models.ImageField(upload_to='productos/')

    def __str__(self):
        return f"Imagen de {self.producto.nombre}"
