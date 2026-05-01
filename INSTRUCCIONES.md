# 🚀 INSTRUCCIONES - Cómo usar las aplicaciones web

## Carpeta: pagina_web#1

Esta carpeta contiene **DOS aplicaciones web**:

---

## 1️⃣ VERSIÓN ESTÁTICA - Portafolio Web

### Archivos necesarios:
- `index.html` ✅
- `styles.css` ✅
- `script.js` ✅

### Uso:
1. Abre el archivo `index.html` en tu navegador
2. ¡Listo! No necesita servidor ni instalación

### Características:
- Portafolio moderno con proyecto
- Galería de 3 proyectos
- Sección de habilidades con barras de progreso
- Formulario de contacto
- Animaciones suaves

---

## 2️⃣ VERSIÓN DINÁMICA - Directorio de Desarrolladores

### Archivos necesarios:
- `dinamica.html` ✅
- `server.js` ✅
- `package.json` ✅
- Node.js instalado en tu PC

### 🔧 Instalación Paso a Paso:

#### **PASO 1: Abre Terminal/CMD en la carpeta pagina_web#1**

Windows:
```
Haz clic derecho en la carpeta → Abrir terminal o cmd
```

#### **PASO 2: Instala Node.js (si no lo tienes)**

Descarga desde: https://nodejs.org/

Verifica que está instalado:
```bash
node --version
npm --version
```

#### **PASO 3: Instala las dependencias**

En la terminal ejecuta:
```bash
npm install
```

Esto instalará:
- Express (servidor web)
- SQLite3 (base de datos)
- CORS (comunicación entre frontend y backend)
- Body-parser (procesamiento de datos)

#### **PASO 4: Inicia el servidor**

En la terminal ejecuta:
```bash
npm start
```

Deberías ver:
```
🚀 Servidor ejecutándose en http://localhost:3000
Conectado a la BD SQLite
Datos de ejemplo insertados
```

#### **PASO 5: Abre la aplicación**

1. Abre tu navegador
2. Ve a: `file:///C:/Users/camet/Documents/VS.code/pagina_web#1/dinamica.html`
   (o arrastra y suelta `dinamica.html` en el navegador)
3. ¡Listo! Ya puedes ver todos los desarrolladores

---

## 📊 ¿Qué hace la aplicación dinámica?

### ✅ Ver Desarrolladores:
- Muestra lista de desarrolladores con foto
- Información: nombre, título, descripción, experiencia
- Habilidades en etiquetas

### 🔍 Buscar:
- Escribe en el campo de búsqueda
- Busca por nombre o habilidad
- Resultados en tiempo real

### 🏷️ Filtrar:
- Selecciona una habilidad (React, Node.js, etc.)
- Filtra automáticamente
- Vuelve a mostrar todos con "Todas las habilidades"

### 👁️ Ver Detalles:
- Haz clic en cualquier tarjeta
- Se abre un modal con información completa
- Ver email y todas las habilidades

### ➕ Agregar Desarrollador:
1. Rellena el formulario:
   - Nombre
   - Título (ej: Frontend Developer)
   - Experiencia (ej: 5 años)
   - Email
   - URL de Imagen
   - Descripción
   - Habilidades (separadas por coma)
2. Haz clic en "Agregar Desarrollador"
3. Se agrega a la base de datos automáticamente

### 🗑️ Eliminar:
- Click en botón "Eliminar" en la tarjeta o modal
- Confirma la eliminación
- Se elimina de la base de datos

---

## 🗄️ Base de Datos

### Ubicación:
`developers.db` (en la carpeta pagina_web#1)

### Se crea automáticamente con 5 desarrolladores:
1. Juan García - Frontend
2. María López - Backend
3. Carlos Martínez - Full Stack
4. Ana Rodríguez - UI/UX Designer
5. Pedro Silva - DevOps

### Puedes verla con:
- SQLite Browser (descargable gratis)
- Visual Studio Code (extensión SQLite)

---

## 🛠️ Solución de Problemas

### ❌ Error: "Cannot find module 'express'"
**Solución**: Ejecuta `npm install`

### ❌ Error: "EADDRINUSE :::3000"
**Significa**: El puerto 3000 ya está en uso

**Soluciones**:
- Cierra otra aplicación en el puerto 3000
- O cambia el puerto en `server.js` línea 6: `const PORT = 3001;`

### ❌ Error: "No developers found"
**Significa**: El servidor no está corriendo

**Solución**: Ejecuta `npm start` en la terminal

### ❌ Error: "Esperando servidor..."
**Significa**: No puede conectar con el backend

**Soluciones**:
1. Verifica que `npm start` está ejecutándose
2. Verifica que la URL en `dinamica.html` es correcta: `const API_URL = 'http://localhost:3000';`
3. Comprueba que el puerto 3000 es accesible

---

## 📸 URLs de Imágenes para Avatares

Usa estos servicios para obtener avatares:

### Opción 1: Pravatar (Recomendado)
```
https://i.pravatar.cc/150?img=1
https://i.pravatar.cc/150?img=2
...
```

### Opción 2: DiceBear
```
https://api.dicebear.com/7.x/avataaars/svg?seed=name
```

### Opción 3: UI Avatars
```
https://ui-avatars.com/api/?name=John+Doe
```

---

## 🔄 Flujo de Datos

```
USUARIO ABRE dinamica.html
    ↓
Frontend carga (HTML + CSS + JavaScript)
    ↓
JavaScript hace: fetch('http://localhost:3000/api/developers')
    ↓
Server.js (Node.js/Express) recibe la solicitud
    ↓
Consulta la base de datos SQLite
    ↓
Devuelve datos en formato JSON
    ↓
Frontend recibe JSON y muestra las tarjetas
    ↓
Usuario ve desarrolladores en pantalla
```

---

## 📱 Características de Desarrollo

### Frontend:
- Interfaz moderna y responsiva
- Búsqueda en tiempo real
- Modal para detalles
- Validación de formularios
- Mensajes de éxito/error

### Backend:
- API RESTful completa
- CRUD (Create, Read, Update, Delete)
- Validación básica
- Manejo de errores
- CORS habilitado

### Base de Datos:
- SQLite (no requiere servidor externo)
- Datos persistentes
- Tabla bien estructurada
- Índice en ID

---

## 🚀 Próximos Pasos

### Para aprender más:

1. **Modifica el código**:
   - Cambia colores en `dinamica.html` (sección `<style>`)
   - Agrega más campos en la tabla
   - Personaliza la interfaz

2. **Agrupa más funcionalidades**:
   - Autenticación de usuarios
   - Sistema de valoraciones
   - Exportar a PDF
   - Cargar imágenes desde formulario

3. **Deploy**:
   - Heroku
   - Vercel
   - Digital Ocean
   - AWS

---

## 📞 Recursos Útiles

- [Node.js Docs](https://nodejs.org/docs/)
- [Express Docs](https://expressjs.com/)
- [SQLite Docs](https://www.sqlite.org/docs.html)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Stack Overflow](https://stackoverflow.com/)

---

## ✅ Checklist de Ejecución

- [ ] Node.js instalado
- [ ] Terminal abierta en pagina_web#1
- [ ] `npm install` ejecutado
- [ ] `npm start` corriendo
- [ ] `dinamica.html` abierto en navegador
- [ ] Se ve "Directorio de Desarrolladores"
- [ ] Se cargan 5 desarrolladores
- [ ] Puedo buscar y filtrar
- [ ] Puedo agregar desarrollador
- [ ] Puedo eliminar desarrollador

---

**¡Listo! Ya tienes una aplicación web dinámica con base de datos corriendo en tu PC.** 🎉

Para volver a usarla:
1. Abre terminal en `pagina_web#1`
2. Ejecuta `npm start`
3. Abre `dinamica.html` en navegador
4. ¡A disfrutar! 🚀
