# Proyecto: Páginas Web Estática y Dinámica

Este proyecto contiene dos versiones de una página web:

## 📁 Carpeta: pagina_web#1

### 1. **Versión Estática** (Portafolio)
Archivos: `index.html`, `styles.css`, `script.js`

Página web moderna y responsiva con:
- Navegación sticky
- Sección hero atractiva
- Galería de proyectos
- Panel de habilidades con barras de progreso
- Formulario de contacto
- Animaciones suaves

**Uso**: Abre `index.html` directamente en el navegador.

---

### 2. **Versión Dinámica** (Directorio de Desarrolladores)
Archivos: `dinamica.html`, `server.js`, `package.json`

**Características:**
- ✅ Backend con Node.js y Express
- ✅ Base de datos SQLite
- ✅ API RESTful CRUD
- ✅ Frontend dinámico con Fetch API
- ✅ Búsqueda y filtrado en tiempo real
- ✅ Modal para ver detalles
- ✅ Agregar/Eliminar desarrolladores
- ✅ Imágenes de avatares dinámicas

#### 🚀 Instalación y uso:

**Paso 1**: Abre terminal en la carpeta `pagina_web#1`

**Paso 2**: Instala dependencias
```bash
npm install
```

**Paso 3**: Inicia el servidor
```bash
npm start
```

El servidor se ejecutará en: `http://localhost:3000`

**Paso 4**: Abre `dinamica.html` en tu navegador

---

## 📊 Estructura de la Base de Datos

```sql
CREATE TABLE developers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    email TEXT NOT NULL,
    skills TEXT NOT NULL,
    experience TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔗 API Endpoints

Todas las rutas usan el prefijo `/api/developers`:

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/developers` | Obtener todos los desarrolladores |
| GET | `/api/developers/:id` | Obtener desarrollador por ID |
| POST | `/api/developers` | Crear nuevo desarrollador |
| PUT | `/api/developers/:id` | Actualizar desarrollador |
| DELETE | `/api/developers/:id` | Eliminar desarrollador |

---

## 📝 Ejemplo de Datos

```json
{
  "name": "Juan García",
  "title": "Frontend Developer",
  "description": "Especialista en React y Vue.js con 5 años de experiencia",
  "image": "https://i.pravatar.cc/150?img=1",
  "email": "juan@example.com",
  "skills": "React, Vue.js, JavaScript, CSS3, HTML5",
  "experience": "5 años"
}
```

---

## 🛠️ Tecnologías Utilizadas

### Versión Estática:
- HTML5
- CSS3 (con animaciones)
- JavaScript Vanilla

### Versión Dinámica:
- **Backend**: Node.js, Express
- **Base de Datos**: SQLite3
- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **API**: Fetch API (REST)
- **Avatares**: Pravatar (dinámicos)

---

## 📁 Archivos en la Carpeta

```
pagina_web#1/
├── index.html          # Versión estática - Portafolio
├── dinamica.html       # Versión dinámica - Directorio
├── styles.css          # Estilos de la versión estática
├── script.js           # JavaScript de la versión estática
├── server.js           # Backend Node.js/Express
├── package.json        # Dependencias npm
├── developers.db       # Base de datos (se crea automáticamente)
├── README.md           # Este archivo
└── .gitignore         # Configuración para Git
```

---

## ⚡ Funcionalidades Principales

### Búsqueda:
- Busca por nombre de desarrollador
- Búsqueda en tiempo real

### Filtrado:
- Filtra por habilidades (React, Node.js, Python, MongoDB, AWS, etc.)
- Selección múltiple de filtros

### CRUD Completo:
- ✅ Create: Agregar nuevos desarrolladores
- ✅ Read: Listar y ver detalles
- ✅ Update: Modificar información
- ✅ Delete: Eliminar desarrolladores

### Experiencia de Usuario:
- Tarjetas responsivas
- Modal con detalles completos
- Validación de formularios
- Mensajes de confirmación
- Interfaz moderna y atractiva

---

## 📝 Datos de Ejemplo (Pre-cargados)

Al iniciar el servidor por primera vez, se cargan automáticamente 5 desarrolladores de ejemplo:
1. **Juan García** - Frontend Developer (React, Vue.js)
2. **María López** - Backend Developer (Node.js, PostgreSQL)
3. **Carlos Martínez** - Full Stack Developer (JavaScript, MongoDB)
4. **Ana Rodríguez** - UI/UX Designer & Developer (Figma, React)
5. **Pedro Silva** - DevOps Engineer (Docker, Kubernetes, AWS)

---

## 🎨 Personalización

### Cambiar colores:
Edita en `dinamica.html` (sección `<style>`):
- Color principal: `#3498db`
- Gradientes: `#667eea`, `#764ba2`

### Agregar más habilidades al filtro:
En `dinamica.html`, añade `<option>` en el selector `#filterSkills`

### Cambiar URL de avatares:
Modifica en `server.js` el valor `image` en `sampleData`

---

## 🔐 Notas de Seguridad

- No incluye autenticación (ideal para demo)
- No valida entrada del lado del servidor (agregar en producción)
- Base de datos local (SQLite)
- Para producción: usar autenticación, validación robusta y HTTPS

---

## 📱 Responsivo

Ambas versiones son completamente responsivas:
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile

---

## 🎯 Próximas Mejoras

- Agregar autenticación de usuarios
- Filtros avanzados
- Sistema de valoraciones
- Chat en tiempo real
- Integración con GitHub
- Base de datos en nube (MongoDB Atlas)
- Deploy en Heroku o Vercel

---

## 📞 Soporte

Para problemas:
1. Verifica que Node.js esté instalado: `node --version`
2. Instala dependencias: `npm install`
3. Ejecuta el servidor: `npm start`
4. Abre en navegador: `http://localhost:3000` → `dinamica.html`

---

Listo para producción y completamente personalizable. ¡Disfruta! 🚀

