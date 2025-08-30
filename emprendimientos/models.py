from django.db import models
from django.conf import settings
from core.models import BaseModel 

class Emprendimiento(BaseModel):
    propietario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True)
    logo = models.ImageField(
        upload_to='emprendimientos/logos/',  # Carpeta dentro de MEDIA_ROOT donde se guardarán las img de logos
        blank=True,
        null=True
    )

    def __str__(self):
        return self.nombre