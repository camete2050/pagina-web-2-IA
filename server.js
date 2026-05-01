const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Crear directorio public si no existe
if (!fs.existsSync(path.join(__dirname, 'public'))) {
    fs.mkdirSync(path.join(__dirname, 'public'));
}

// Inicializar base de datos
const db = new sqlite3.Database(path.join(__dirname, 'developers.db'), (err) => {
    if (err) {
        console.error('Error al conectar la BD:', err);
    } else {
        console.log('Conectado a la BD SQLite');
        createTable();
        insertSampleData();
    }
});

// Crear tabla de desarrolladores
function createTable() {
    db.run(`
        CREATE TABLE IF NOT EXISTS developers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            image TEXT NOT NULL,
            email TEXT NOT NULL,
            skills TEXT NOT NULL,
            experience TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

// Insertar datos de ejemplo
function insertSampleData() {
    db.get("SELECT COUNT(*) as count FROM developers", (err, row) => {
        if (row && row.count === 0) {
            const sampleData = [
                {
                    name: 'Juan García',
                    title: 'Frontend Developer',
                    description: 'Especialista en React y Vue.js con 5 años de experiencia',
                    image: 'https://i.pravatar.cc/150?img=1',
                    email: 'juan@example.com',
                    skills: 'React, Vue.js, JavaScript, CSS3, HTML5',
                    experience: '5 años'
                },
                {
                    name: 'María López',
                    title: 'Backend Developer',
                    description: 'Experta en Node.js y bases de datos relacional',
                    image: 'https://i.pravatar.cc/150?img=2',
                    email: 'maria@example.com',
                    skills: 'Node.js, Express, PostgreSQL, MongoDB, Python',
                    experience: '6 años'
                },
                {
                    name: 'Carlos Martínez',
                    title: 'Full Stack Developer',
                    description: 'Desarrollador completo con experiencia en startups',
                    image: 'https://i.pravatar.cc/150?img=3',
                    email: 'carlos@example.com',
                    skills: 'JavaScript, React, Node.js, MongoDB, AWS',
                    experience: '4 años'
                },
                {
                    name: 'Ana Rodríguez',
                    title: 'UI/UX Designer & Developer',
                    description: 'Diseñadora y desarrolladora con enfoque en experiencia del usuario',
                    image: 'https://i.pravatar.cc/150?img=4',
                    email: 'ana@example.com',
                    skills: 'Figma, React, CSS, Animation, Design Systems',
                    experience: '4 años'
                },
                {
                    name: 'Pedro Silva',
                    title: 'DevOps Engineer',
                    description: 'Especialista en infraestructura y deployment',
                    image: 'https://i.pravatar.cc/150?img=5',
                    email: 'pedro@example.com',
                    skills: 'Docker, Kubernetes, AWS, CI/CD, Linux',
                    experience: '7 años'
                }
            ];

            sampleData.forEach(dev => {
                db.run(
                    `INSERT INTO developers (name, title, description, image, email, skills, experience) 
                     VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [dev.name, dev.title, dev.description, dev.image, dev.email, dev.skills, dev.experience]
                );
            });
            console.log('Datos de ejemplo insertados');
        }
    });
}

// RUTAS API

// GET - Obtener todos los desarrolladores
app.get('/api/developers', (req, res) => {
    db.all('SELECT * FROM developers ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows || []);
        }
    });
});

// GET - Obtener un desarrollador por ID
app.get('/api/developers/:id', (req, res) => {
    db.get('SELECT * FROM developers WHERE id = ?', [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (!row) {
            res.status(404).json({ error: 'Desarrollador no encontrado' });
        } else {
            res.json(row);
        }
    });
});

// POST - Crear nuevo desarrollador
app.post('/api/developers', (req, res) => {
    const { name, title, description, image, email, skills, experience } = req.body;
    
    if (!name || !title || !email) {
        return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    db.run(
        `INSERT INTO developers (name, title, description, image, email, skills, experience) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, title, description, image, email, skills, experience],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ id: this.lastID, message: 'Desarrollador creado' });
            }
        }
    );
});

// PUT - Actualizar desarrollador
app.put('/api/developers/:id', (req, res) => {
    const { name, title, description, image, email, skills, experience } = req.body;
    
    db.run(
        `UPDATE developers SET name = ?, title = ?, description = ?, image = ?, email = ?, skills = ?, experience = ? 
         WHERE id = ?`,
        [name, title, description, image, email, skills, experience, req.params.id],
        (err) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ message: 'Desarrollador actualizado' });
            }
        }
    );
});

// DELETE - Eliminar desarrollador
app.delete('/api/developers/:id', (req, res) => {
    db.run('DELETE FROM developers WHERE id = ?', [req.params.id], (err) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ message: 'Desarrollador eliminado' });
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});
