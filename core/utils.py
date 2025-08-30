import uuid

def generar_codigo_unico():
    """Genera un código único para productos, etc."""
    return str(uuid.uuid4())[:8].upper()
