# GUÍA PARA PROBAR LA API EN POSTMAN

##  PASO 1: Arrancar el Servidor

Antes de hacer cualquier cosa en Postman, tienes que encender el servidor de Django:

```bash
python manage.py runserver
```

Verás algo como: `Starting development server at http://127.0.0.1:8000/`

** IMPORTANTE:** NO CIERRES ESTA VENTANA. Déjala abierta mientras usas Postman.

---

## PASO 2: Entender los Tokens

Algunas rutas son **públicas** (cualquiera puede usarlas sin registrarse).
Otras rutas son **privadas** (necesitas estar registrado y tener un TOKEN).

### ¿Qué es un TOKEN?
Es como una llave que te da el servidor cuando inicias sesión. Sin esa llave, no puedes entrar a ciertas partes de la API.

### ¿Cómo usar el TOKEN en Postman?
Cuando una ruta necesite TOKEN, en Postman:
1. Ve a la pestaña **"Headers"**
2. Agrega esto:
   - **Key:** `Authorization`
   - **Value:** `Token aquí_pegas_tu_token`

**Ejemplo:**
```
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```

---

## TODAS LAS RUTAS DE LA API

### **MÓDULO: USUARIOS** (Crear cuenta, iniciar sesión, etc.)

#### **REGISTRARSE** (Crear una cuenta nueva)
- **Tipo:** POST
- **URL:** `http://127.0.0.1:8000/api/register/`
- **¿Necesita TOKEN?** NO
- **Body (JSON):**
```json
{
  "username": "juanito",
  "email": "juanito@gmail.com",
  "password": "miContraseña123",
  "first_name": "Juan",
  "last_name": "Pérez"
}
```
- **¿Qué devuelve?** Tu TOKEN y datos del usuario
- **Respuesta ejemplo:**
```json
{
  "token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b",
  "user_id": 1,
  "email": "juanito@gmail.com",
  "message": "Usuario registrado exitosamente"
}
```

---

#### **INICIAR SESIÓN** (Login)
- **Tipo:** POST
- **URL:** `http://127.0.0.1:8000/api/login/`
- **¿Necesita TOKEN?** NO
- **Body (JSON):**
```json
{
  "username": "juanito",
  "password": "miContraseña123"
}
```
- **¿Qué devuelve?** Tu TOKEN
- **Respuesta ejemplo:**
```json
{
  "token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b",
  "user_id": 1,
  "email": "juanito@gmail.com",
  "message": "Login exitoso"
}
```

** GUARDA ESTE TOKEN, LO NECESITARÁS PARA TODO LO DEMÁS**

---

####  **VER MI PERFIL**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/usuarios/me/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```
- **Body:** Ninguno
- **¿Qué devuelve?** Tu información de usuario

---

####  **EDITAR MI PERFIL**
- **Tipo:** PATCH (para cambiar solo algunos datos) o PUT (para cambiar todo)
- **URL:** `http://127.0.0.1:8000/api/usuarios/me/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```
- **Body (JSON) - Ejemplo cambiando email:**
```json
{
  "email": "nuevo_email@gmail.com",
  "first_name": "Juan Carlos"
}
```

---

####  **CERRAR SESIÓN** (Logout)
- **Tipo:** POST
- **URL:** `http://127.0.0.1:8000/api/logout/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```
- **Body:** Ninguno

---

####  **ELIMINAR MI CUENTA**
- **Tipo:** DELETE
- **URL:** `http://127.0.0.1:8000/api/usuarios/delete_account/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```
- **Body:** Ninguno
- **CUIDADO:** Esto borra tu cuenta PARA SIEMPRE.

---

###  **MÓDULO: EMPRENDIMIENTOS** (Tus negocios)

####  **VER TODOS LOS EMPRENDIMIENTOS** (Lista completa)
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/emprendimientos/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body:** Ninguno

---

####  **VER SOLO MIS EMPRENDIMIENTOS**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/emprendimientos/?mis_emprendimientos=true`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body:** Ninguno

---

####  **VER UN EMPRENDIMIENTO ESPECÍFICO**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/emprendimientos/1/`
  - (Cambia el `1` por el ID del emprendimiento que quieres ver)
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```

---

#### **CREAR UN EMPRENDIMIENTO NUEVO**
- **Tipo:** POST
- **URL:** `http://127.0.0.1:8000/api/emprendimientos/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body (JSON):**
```json
{
  "nombre": "Mi Tiendita",
  "descripcion": "Vendo cosas hechas a mano",
  "activo": true
}
```

---

#### **EDITAR UN EMPRENDIMIENTO**
- **Tipo:** PATCH o PUT
- **URL:** `http://127.0.0.1:8000/api/emprendimientos/1/`
  - (Cambia el `1` por el ID de tu emprendimiento)
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body (JSON):**
```json
{
  "nombre": "Mi Tiendita 2.0",
  "descripcion": "Nueva descripción"
}
```

---

#### **ELIMINAR UN EMPRENDIMIENTO**
- **Tipo:** DELETE
- **URL:** `http://127.0.0.1:8000/api/emprendimientos/1/`
  - (Cambia el `1` por el ID que quieres borrar)
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body:** Ninguno

---

### **MÓDULO: PRODUCTOS** (Artículos que vendes)

#### **VER TODAS LAS CATEGORÍAS**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/categorias/`
- **¿Necesita TOKEN?** NO (las categorías son públicas)

---

#### **VER TODOS LOS PRODUCTOS**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/productos/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```

---

#### **VER SOLO MIS PRODUCTOS**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/productos/?mis_productos=true`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```

---

#### **VER UN PRODUCTO ESPECÍFICO**
- **Tipo:** GET
- **URL:** `http://127.0.0.1:8000/api/productos/1/`
  - (Cambia el `1` por el ID del producto)
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```

---

#### **CREAR UN PRODUCTO NUEVO**
- **Tipo:** POST
- **URL:** `http://127.0.0.1:8000/api/productos/`
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body (JSON):**
```json
{
  "nombre": "Collar artesanal",
  "descripcion": "Hecho a mano con piedras naturales",
  "precio": 15.99,
  "emprendimiento_id": 1,
  "categoria": 2,
  "activo": true
}
```
** Nota:** `emprendimiento_id` es el ID de TU emprendimiento (debe ser tuyo). `categoria` es el ID de una categoría que exista.

---

####  **EDITAR UN PRODUCTO**
- **Tipo:** PATCH o PUT
- **URL:** `http://127.0.0.1:8000/api/productos/1/`
  - (Cambia el `1` por el ID de tu producto)
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body (JSON):**
```json
{
  "precio": 19.99,
  "descripcion": "Actualicé la descripción"
}
```

---

####  **ELIMINAR UN PRODUCTO**
- **Tipo:** DELETE
- **URL:** `http://127.0.0.1:8000/api/productos/1/`
  - (Cambia el `1` por el ID del producto)
- **¿Necesita TOKEN?** SÍ
- **Headers:**
```
Authorization: Token tu_token_aqui
```
- **Body:** Ninguno

---

##  RESUMEN RÁPIDO (Chuleta)

### Rutas SIN Token (Públicas):
- `POST /api/register/` - Crear cuenta
- `POST /api/login/` - Iniciar sesión
- `GET /api/categorias/` - Ver categorías

### Rutas CON Token (Privadas):
-  **Usuarios:**
  - `GET /api/usuarios/me/` - Ver mi perfil
  - `PATCH /api/usuarios/me/` - Editar mi perfil
  - `POST /api/logout/` - Cerrar sesión
  - `DELETE /api/usuarios/delete_account/` - Borrar mi cuenta

-  **Emprendimientos:**
  - `GET /api/emprendimientos/` - Ver todos
  - `GET /api/emprendimientos/?mis_emprendimientos=true` - Ver solo míos
  - `GET /api/emprendimientos/{id}/` - Ver uno específico
  - `POST /api/emprendimientos/` - Crear nuevo
  - `PATCH /api/emprendimientos/{id}/` - Editar
  - `DELETE /api/emprendimientos/{id}/` - Eliminar

-  **Productos:**
  - `GET /api/productos/` - Ver todos
  - `GET /api/productos/?mis_productos=true` - Ver solo míos
  - `GET /api/productos/{id}/` - Ver uno específico
  - `POST /api/productos/` - Crear nuevo
  - `PATCH /api/productos/{id}/` - Editar
  - `DELETE /api/productos/{id}/` - Eliminar

---

##  ERRORES COMUNES Y SOLUCIONES

### Error 404 (No encontrado)
- **Problema:** La URL está mal escrita
- **Solución:** Verifica que:
  - Comience con `http://127.0.0.1:8000`
  - No tenga espacios
  - Termine con `/`

### Error 401 (No autorizado)
- **Problema:** Falta el TOKEN o está mal
- **Solución:**
  - Ve a Headers
  - Verifica que tengas: `Authorization: Token tu_token_aqui`
  - Asegúrate de que el token sea el correcto

### Error 403 (Prohibido)
- **Problema:** Estás intentando editar algo que no es tuyo
- **Solución:** Solo puedes editar TUS propios emprendimientos/productos

### Error 400 (Datos incorrectos)
- **Problema:** Te falta algo en el Body o está mal escrito
- **Solución:** Revisa el JSON del Body, compara con los ejemplos

### Parse Error en Postman
- **Problema:** El servidor no está encendido
- **Solución:** Ejecuta `python manage.py runserver` primero

---

##  FLUJO TÍPICO DE PRUEBA

1. **Registrarse**: `POST /api/register/` → Obtienes un TOKEN
2. **Crear emprendimiento**: `POST /api/emprendimientos/` (con TOKEN)
3. **Ver mis emprendimientos**: `GET /api/emprendimientos/?mis_emprendimientos=true`
4. **Crear producto**: `POST /api/productos/` (con emprendimiento_id)
5. **Ver mis productos**: `GET /api/productos/?mis_productos=true`
6. **Editar producto**: `PATCH /api/productos/1/`
7. **Cerrar sesión**: `POST /api/logout/`

---

##  CONSEJOS

-  **Guarda tu TOKEN**: Cópialo en un bloc de notas después de registrarte o hacer login
-  **Guarda las peticiones en Postman**: Crea una colección para no tener que escribir todo otra vez
-  **Prueba primero GET**: Antes de editar algo, prueba verlo con GET para asegurarte de que existe
-  **Content-Type**: Postman lo pone automáticamente, pero si hay problemas, asegúrate de tener `Content-Type: application/json` en Headers

