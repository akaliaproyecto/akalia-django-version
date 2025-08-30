from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    ROL_CHOICES = [
        ('user', 'Usuario'),
    ]
    rol = models.CharField(max_length=10, choices=ROL_CHOICES, default='user')
    telefono = models.CharField(max_length=10, blank=True, null=True)
    
    @property
    def is_admin(self):
        return self.is_staff or self.is_superuser

    @property
    def is_user(self):
        return self.rol == 'user'