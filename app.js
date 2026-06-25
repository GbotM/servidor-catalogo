const express = require('express');
const app = express();
const PORT = 5000;

// Configurar EJS como motor de vistas
app.set('view engine', 'ejs');

// Ruta 1: Transmisiones
app.get('/catalogo/transmisiones', (req, res) => {
    res.render('transmisiones');
});

// Ruta 2: Diferenciales
app.get('/diferenciales', (req, res) => {
    res.render('diferenciales');
});

// Ruta 3: Coronas y Piñones
app.get('/corona-pinon', (req, res) => {
    res.render('corona-pinon');
});

// Ruta opcional para la raíz (Home) para que no dé error al entrar a http://localhost:5000
app.get('/', (req, res) => {
    res.send('<h1>Servidor de Componentes de Servicio Pesado Activo</h1><p>Visita las rutas del catálogo en la URL.</p>');
});

// Escuchar en el puerto 5000
app.listen(PORT, () => {
    console.log(`Servidor corriendo localmente en http://localhost:${PORT}`);
});