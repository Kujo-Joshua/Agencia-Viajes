const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json()); // Permitir recibir datos en formato JSON

// 1. Obtener viajes (Nota el cambio de desestructuración: const { rows } = ...)
app.get('/api/viajes', async (req, res) => {
    try {
        const { rows } = await db.query(`
            SELECT 
                v.viajes_codigo, v.viajes_numeroPlaza, v.viajes_fecha, v.viajes_otro,
                vj.via_nombre AS viajero_nombre, vj.via_dni,
                o.ori_nombre AS origen_nombre,
                d.des_nombre AS destino_nombre
            FROM Viajes v
            JOIN Viajero vj ON v.via_dni = vj.via_dni
            JOIN Origen o ON v.ori_codigo = o.ori_codigo
            JOIN Destino d ON v.des_codigo = d.des_codigo
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. Registrar un nuevo viaje (Nota los $1, $2 y el RETURNING)
app.post('/api/viajes', async (req, res) => {
    const { viajes_numeroPlaza, viajes_fecha, viajes_otro, ori_codigo, des_codigo, via_dni } = req.body;
    try {
        const { rows } = await db.query(
            `INSERT INTO Viajes (viajes_numeroPlaza, viajes_fecha, viajes_otro, ori_codigo, des_codigo, via_dni) 
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING viajes_codigo`,
            [viajes_numeroPlaza, viajes_fecha, viajes_otro, ori_codigo, des_codigo, via_dni]
        );
        res.status(201).json({ id: rows[0].viajes_codigo, message: 'Viaje registrado con éxito' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. Auxiliares (Nota el cambio de desestructuración)
app.get('/api/auxiliares', async (req, res) => {
    try {
        const viajerosResult = await db.query('SELECT via_dni, via_nombre FROM Viajero');
        const origenesResult = await db.query('SELECT ori_codigo, ori_nombre FROM Origen');
        const destinosResult = await db.query('SELECT des_codigo, des_nombre FROM Destino');
        
        res.json({ 
            viajeros: viajerosResult.rows, 
            origenes: origenesResult.rows, 
            destinos: destinosResult.rows 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Obtener todos los viajeros
app.get('/api/viajeros', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM Viajero');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. Registrar un nuevo viajero
app.post('/api/viajeros', async (req, res) => {
    const { via_dni, via_nombre, via_direccion, via_telefono } = req.body;
    try {
        await db.query(
            `INSERT INTO Viajero (via_dni, via_nombre, via_direccion, via_telefono) 
             VALUES ($1, $2, $3, $4)`,
            [via_dni, via_nombre, via_direccion, via_telefono]
        );
        res.status(201).json({ message: 'Viajero registrado con éxito' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 6. Eliminar un viaje por su código
app.delete('/api/viajes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM Viajes WHERE viajes_codigo = $1', [id]);
        res.json({ message: 'Viaje eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 7. Modificar un viaje existente
app.put('/api/viajes/:id', async (req, res) => {
    const { id } = req.params;
    const { viajes_numeroPlaza, viajes_fecha, viajes_otro, ori_codigo, des_codigo, via_dni } = req.body;
    try {
        await db.query(
            `UPDATE Viajes 
             SET viajes_numeroPlaza = $1, viajes_fecha = $2, viajes_otro = $3, 
                 ori_codigo = $4, des_codigo = $5, via_dni = $6 
             WHERE viajes_codigo = $7`,
            [viajes_numeroPlaza, viajes_fecha, viajes_otro, ori_codigo, des_codigo, via_dni, id]
        );
        res.json({ message: 'Viaje actualizado con éxito' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});