// Ejemplo de cómo usar la API

// 1. OBTENER TODOS LOS DESARROLLADORES
fetch('http://localhost:3000/api/developers')
  .then(res => res.json())
  .then(data => console.log('Todos:', data))
  .catch(err => console.error('Error:', err));

// 2. OBTENER UN DESARROLLADOR POR ID
fetch('http://localhost:3000/api/developers/1')
  .then(res => res.json())
  .then(data => console.log('Desarrollador 1:', data))
  .catch(err => console.error('Error:', err));

// 3. CREAR UN NUEVO DESARROLLADOR
const newDeveloper = {
  name: "José Pérez",
  title: "Mobile Developer",
  description: "Especialista en React Native con 3 años de experiencia",
  image: "https://i.pravatar.cc/150?img=6",
  email: "jose@example.com",
  skills: "React Native, JavaScript, TypeScript, Firebase",
  experience: "3 años"
};

fetch('http://localhost:3000/api/developers', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newDeveloper)
})
  .then(res => res.json())
  .then(data => console.log('Creado:', data))
  .catch(err => console.error('Error:', err));

// 4. ACTUALIZAR UN DESARROLLADOR
const updatedDeveloper = {
  name: "Juan García García",
  title: "Senior Frontend Developer",
  description: "Especialista en React y Vue.js con 6 años de experiencia",
  image: "https://i.pravatar.cc/150?img=1",
  email: "juan@example.com",
  skills: "React, Vue.js, JavaScript, TypeScript, CSS3, HTML5",
  experience: "6 años"
};

fetch('http://localhost:3000/api/developers/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(updatedDeveloper)
})
  .then(res => res.json())
  .then(data => console.log('Actualizado:', data))
  .catch(err => console.error('Error:', err));

// 5. ELIMINAR UN DESARROLLADOR
fetch('http://localhost:3000/api/developers/1', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log('Eliminado:', data))
  .catch(err => console.error('Error:', err));

// ============================================
// FUNCIONES ÚTILES PARA COPIAR/PEGAR
// ============================================

// Función para obtener todos
async function getAllDevelopers() {
  try {
    const response = await fetch('http://localhost:3000/api/developers');
    const developers = await response.json();
    console.log('Desarrolladores:', developers);
    return developers;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Función para crear
async function createDeveloper(devData) {
  try {
    const response = await fetch('http://localhost:3000/api/developers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(devData)
    });
    const result = await response.json();
    console.log('Creado:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Función para actualizar
async function updateDeveloper(id, devData) {
  try {
    const response = await fetch(`http://localhost:3000/api/developers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(devData)
    });
    const result = await response.json();
    console.log('Actualizado:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Función para eliminar
async function deleteDeveloper(id) {
  try {
    const response = await fetch(`http://localhost:3000/api/developers/${id}`, {
      method: 'DELETE'
    });
    const result = await response.json();
    console.log('Eliminado:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// USO:
// getAllDevelopers();
// createDeveloper({ name: "Test", title: "Developer", ... });
// updateDeveloper(1, { name: "Updated", ... });
// deleteDeveloper(1);
