from django import forms
from django.contrib.auth.forms import UserCreationForm, UserChangeForm, AuthenticationForm
from .models import Usuario

class RegistroForm(UserCreationForm):
    email = forms.EmailField(required=True, label="Correo")
    first_name = forms.CharField(label="Nombre", max_length=100)
    last_name = forms.CharField(label="Apellido", max_length=100)  
    telefono = forms.CharField(label="Teléfono", max_length=20, required=False)

    class Meta:
        model = Usuario
        fields = ['email', 'first_name', 'last_name', 'telefono', 'password1', 'password2']

    def save(self, commit=True):
        user = super().save(commit=False)
        # Use email as username and normalize to lowercase
        user.username = self.cleaned_data['email'].lower()
        user.email = self.cleaned_data['email'].lower()
        user.first_name = self.cleaned_data['first_name']
        user.last_name = self.cleaned_data['last_name']
        user.telefono = self.cleaned_data.get('telefono', '')
        if commit:
            user.save()
        return user

    def clean_email(self):
        """Ensure the email is unique and used as username."""
        email = self.cleaned_data.get('email')
        if email and Usuario.objects.filter(username__iexact=email).exists():
            raise forms.ValidationError('Ya existe una cuenta con ese correo.')
        return email
    

class LoginForm(AuthenticationForm):
    username = forms.EmailField(widget=forms.EmailInput(attrs={
        'class': 'akalia-input',
        'placeholder': 'Correo',
        'required': 'true'
    }))
    password = forms.CharField(widget=forms.PasswordInput(attrs={
        'class': 'akalia-input',
        'placeholder': 'Contraseña',
        'required': 'true',
        'id': 'loginPwd'
    }))

class EditarPerfilForm(UserChangeForm):
        password = None  #  ocultamos el campo password

        class Meta:
            model = Usuario
            fields = ['first_name', 'last_name', 'email', 'telefono']