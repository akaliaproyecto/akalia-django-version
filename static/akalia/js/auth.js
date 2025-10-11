/* Manejo de autenticación y estado de usuario */

// Verificar si el usuario está autenticado
function estaAutenticado() {
  const token = localStorage.getItem('authToken');
  return token !== null && token !== '';
}

// Obtener información del usuario
function obtenerUsuario() {
  return {
    id: localStorage.getItem('userId'),
    email: localStorage.getItem('userEmail'),
    token: localStorage.getItem('authToken')
  };
}

// Cerrar sesión
async function cerrarSesion() {
  const token = localStorage.getItem('authToken');
  
  if (token) {
    try {
      // Llamar a la API de logout
      await fetch('/api/logout/', {
        method: 'POST',
        headers: {
          'Authorization': `Token ${token}`,
          'Content-Type': 'application/json',
        }
      });
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }
  
  // Limpiar localStorage
  localStorage.removeItem('authToken');
  localStorage.removeItem('userId');
  localStorage.removeItem('userEmail');
  
  // Mostrar notificación
  if (typeof window.mostrarToast === 'function') {
    window.mostrarToast('Sesión cerrada correctamente', 'info');
  }
  
  // Recargar página
  setTimeout(() => {
    window.location.href = '/';
  }, 500);
}

// Actualizar UI según estado de autenticación
function actualizarUI() {
  const autenticado = estaAutenticado();
  const usuario = obtenerUsuario();
  
  console.log('🔐 Estado de autenticación:', autenticado);
  console.log('👤 Usuario:', usuario);
  
  // Obtener los contenedores de los navbars
  const navbarVisitor = document.getElementById('navbar-visitor');
  const navbarUser = document.getElementById('navbar-user');
  
  if (autenticado) {
    // Usuario autenticado: mostrar navbar de usuario
    console.log('✅ Mostrando navbar de usuario autenticado');
    
    if (navbarVisitor) navbarVisitor.style.display = 'none';
    if (navbarUser) navbarUser.style.display = 'block';
    
    // Cargar nombre del usuario desde la API
    cargarNombreUsuario();
    
  } else {
    // Usuario NO autenticado: mostrar navbar de visitante
    console.log('ℹ️ Mostrando navbar de visitante');
    
    if (navbarVisitor) navbarVisitor.style.display = 'block';
    if (navbarUser) navbarUser.style.display = 'none';
  }
  
  // Manejar elementos con atributo data-auth (para futuras implementaciones)
  const botonesVisitante = document.querySelectorAll('[data-auth="visitor"]');
  const botonesUsuario = document.querySelectorAll('[data-auth="user"]');
  
  botonesVisitante.forEach(btn => {
    btn.style.display = autenticado ? 'none' : '';
  });
  
  botonesUsuario.forEach(btn => {
    btn.style.display = autenticado ? '' : 'none';
  });
  
  // Actualizar elementos con data-user-email
  const elementosEmail = document.querySelectorAll('[data-user-email]');
  elementosEmail.forEach(el => {
    if (autenticado && usuario.email) {
      el.textContent = usuario.email;
    }
  });
}

// Configurar headers para peticiones autenticadas
function obtenerHeadersAuth(isFormData = false) {
  const token = localStorage.getItem('authToken');
  const headers = {
    'Authorization': `Token ${token}`,
  };
  
  // No agregar Content-Type si es FormData (fetch lo hace automáticamente con el boundary correcto)
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
}

// Hacer petición autenticada
async function fetchAuth(url, options = {}) {
  const token = localStorage.getItem('authToken');
  
  // Si no hay token, lanzar error específico
  if (!token) {
    throw new Error('Authentication required. Please login first.');
  }
  
  // Detectar si el body es FormData
  const isFormData = options.body instanceof FormData;
  
  const headers = {
    ...obtenerHeadersAuth(isFormData),
    ...(options.headers || {})
  };
  
  const response = await fetch(url, {
    ...options,
    headers
  });
  
  // Si responde 401, el token es inválido
  if (response.status === 401) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    throw new Error('401: Your session has expired. Please login again.');
  }
  
  return response;
}

// Hacer funciones globales
window.estaAutenticado = estaAutenticado;
window.obtenerUsuario = obtenerUsuario;
window.cerrarSesion = cerrarSesion;
window.actualizarUI = actualizarUI;
window.obtenerHeadersAuth = obtenerHeadersAuth;
window.fetchAuth = fetchAuth;

// Actualizar UI al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  actualizarUI();
  
  // Configurar todos los enlaces de logout
  const logoutLinks = document.querySelectorAll('a[href*="logout"]');
  logoutLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  });
  
  // Configurar botón de logout si existe
  const btnLogout = document.getElementById('btnLogout');
  if (btnLogout) {
    btnLogout.addEventListener('click', (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  }
});

/**
 * Cargar el nombre del usuario desde la API y actualizar el navbar
 */
async function cargarNombreUsuario() {
  try {
    const response = await fetchAuth('/api/usuarios/me/');
    
    if (response.ok) {
      const usuario = await response.json();
      
      // Actualizar el nombre en el span del navbar
      const userFirstNameSpan = document.getElementById('user-first-name');
      if (userFirstNameSpan) {
        // Usar el nombre si existe, sino usar parte del email
        const nombreMostrar = usuario.nombre || usuario.email.split('@')[0];
        userFirstNameSpan.textContent = nombreMostrar;
      }
      
      console.log('👤 Nombre de usuario cargado:', usuario.nombre || usuario.email);
    }
  } catch (error) {
    console.error('Error al cargar nombre de usuario:', error);
    // Si falla, usar el email del localStorage como fallback
    const usuario = obtenerUsuario();
    const userFirstNameSpan = document.getElementById('user-first-name');
    if (userFirstNameSpan && usuario.email) {
      userFirstNameSpan.textContent = usuario.email.split('@')[0];
    }
  }
}
