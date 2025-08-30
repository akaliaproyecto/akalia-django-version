def rol_usuario(request):
    """
    Retorna el rol del usuario para mostrar la navbar correcta.
    """
    if request.user.is_authenticated:
        if request.user.is_superuser:
            return {'rol': 'admin'}
        else:
            return {'rol': 'usuario'}
    return {'rol': 'visitante'}
